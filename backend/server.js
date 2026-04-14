const express = require('express')
const cors = require('cors')
const axios = require('axios')
const path = require('path')
const fs = require('fs')
const ffmpeg = require('fluent-ffmpeg')
const ffmpegPath = require('ffmpeg-static')

ffmpeg.setFfmpegPath(ffmpegPath)

const app = express()
app.use(cors())

// ==========================
// 🔥 MULTI SERVER FUNCTION
const getVideo = async (url) => {

  // SERVER 1
  try {
    const res = await axios.get(`https://tikwm.com/api/?url=${url}`)
    if (res.data.data) {
      return {
        thumbnail: res.data.data.cover,
        video: res.data.data.play
      }
    }
  } catch {
    console.log('Server 1 gagal')
  }

  // SERVER 2
  try {
    const res = await axios.get(`https://api.douyin.wtf/api?url=${url}`)
    return {
      thumbnail: res.data.thumbnail,
      video: res.data.play
    }
  } catch {
    console.log('Server 2 gagal')
  }

  throw new Error('Semua server gagal')
}

// ==========================
// 🎬 GET DATA
app.get('/download', async (req, res) => {
  try {
    const url = req.query.url
    if (!url) return res.status(400).json({ error: 'URL kosong' })

    const data = await getVideo(url)

    res.json(data)

  } catch (err) {
    console.log(err)
    res.status(500).json({ error: 'Gagal ambil video' })
  }
})

// ==========================
// ⬇️ DOWNLOAD 720 (PROXY AMAN)
app.get('/download-720', async (req, res) => {
  try {
    const { url } = req.query
    if (!url) return res.send('URL kosong')

    const response = await axios({
      url,
      method: 'GET',
      responseType: 'stream',
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Referer": "https://www.tiktok.com/"
      }
    })

    res.setHeader('Content-Disposition', 'attachment; filename="video_720.mp4"')
    res.setHeader('Content-Type', 'video/mp4')

    response.data.pipe(res)

  } catch (err) {
    console.log(err.message)
    res.send('Download gagal')
  }
})

// ==========================
// ⚡ DOWNLOAD 1080 (SUPER CEPAT - REDIRECT)
app.get('/download-1080', async (req, res) => {
  try {
    const { url } = req.query

    const data = await getVideo(url)

    const response = await axios({
      url: data.video,
      method: 'GET',
      responseType: 'stream',
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Referer": "https://www.tiktok.com/"
      }
    })

    res.setHeader('Content-Disposition', 'attachment; filename="video_hd.mp4"')
    res.setHeader('Content-Type', 'video/mp4')

    response.data.pipe(res)

  } catch (err) {
    console.log(err)
    res.send('HD gagal')
  }
})

// ==========================
// 🎧 MP3 (STABIL)
app.get('/mp3', async (req, res) => {
  try {
    const { url } = req.query
    if (!url) return res.send('URL kosong')

    const data = await getVideo(url)
    const videoUrl = data.video

    const videoPath = path.join(__dirname, `video_${Date.now()}.mp4`)
    const audioPath = path.join(__dirname, `audio_${Date.now()}.mp3`)

    // download video dulu
    const response = await axios({
      url: videoUrl,
      method: 'GET',
      responseType: 'stream'
    })

    const writer = fs.createWriteStream(videoPath)
    response.data.pipe(writer)

    writer.on('finish', () => {

      ffmpeg(videoPath)
        .audioBitrate(128)
        .toFormat('mp3')
        .on('end', () => {
          res.download(audioPath, () => {
            fs.unlinkSync(videoPath)
            fs.unlinkSync(audioPath)
          })
        })
        .on('error', (err) => {
          console.log(err)
          res.send('Convert gagal')
        })
        .save(audioPath)

    })

  } catch (err) {
    console.log(err)
    res.send('MP3 gagal total')
  }
})

// ==========================
app.listen(3000, () => {
  console.log('🔥 MULTI SERVER PRO jalan di http://localhost:3000')
})