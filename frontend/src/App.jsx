import { useState, useEffect } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { FaDownload, FaMusic, FaCheckCircle, FaGlobe } from 'react-icons/fa'

export default function App() {
  const [url, setUrl] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [notif, setNotif] = useState('')
  const [lang, setLang] = useState('en')
  const [openLang, setOpenLang] = useState(false)
  const languageNames = {
          en: "English",
          id: "Indonesia",
          es: "Español",
          fr: "Français",
          de: "Deutsch",
          pt: "Português",
          ar: "العربية",
          hi: "हिन्दी",
          ja: "日本語",
          zh: "中文"
        }

  // 🌍 10 BAHASA FULL
  const languages = {
    en: {
      title: "Download TikTok Video Without Watermark",
      desc: "Fast, free and high-quality TikTok downloader.",
      input: "Paste TikTok link here...",
      btn: "Download",
      tutorialTitle: "How to Download",
      tutorial1: "Copy TikTok link",
      tutorial2: "Paste into input",
      tutorial3: "Click download",
      advTitle: "Advantages",
      adv1: "No watermark",
      adv2: "Fast download",
      adv3: "Free forever",
      mp3: "Convert to MP3",
      hd: "Download Vide HD+ (Ads)",
      sd: "Download Video",
      success: "Success!",
      error: "Failed!",
      processing: "Processing...",
      about: "SITIK is a modern TikTok downloader that allows users to download videos without watermark in high quality and convert them into MP3 easily."
    },

    id: {
      title: "Download Video TikTok Tanpa Watermark",
      desc: "Downloader TikTok cepat, gratis, dan kualitas tinggi.",
      input: "Tempel link TikTok di sini...",
      btn: "Download",
      tutorialTitle: "Cara Download",
      tutorial1: "Salin link TikTok",
      tutorial2: "Tempel di kolom",
      tutorial3: "Klik download",
      advTitle: "Kelebihan",
      adv1: "Tanpa watermark",
      adv2: "Download cepat",
      adv3: "Gratis selamanya",
      mp3: "Convert ke MP3",
      hd: "Download Vide HD+ (Iklan)",
      sd: "Download Video",
      success: "Berhasil!",
      error: "Gagal!",
      processing: "Memproses...",
      about: "SITIK adalah tools download TikTok modern dengan kualitas HD dan fitur MP3."
    },

    es: { title:"Descargar TikTok", desc:"Rápido y gratis", input:"Pega enlace...", btn:"Descargar", tutorialTitle:"Cómo usar", tutorial1:"Copiar link", tutorial2:"Pegar", tutorial3:"Descargar", advTitle:"Ventajas", adv1:"Sin marca", adv2:"Rápido", adv3:"Gratis", mp3:"MP3", hd:"1080p", sd:"720p", success:"OK", error:"Error", processing:"Procesando...", about:"Herramienta moderna TikTok." },

    fr: { title:"Télécharger TikTok", desc:"Rapide et gratuit", input:"Collez lien...", btn:"Télécharger", tutorialTitle:"Guide", tutorial1:"Copier", tutorial2:"Coller", tutorial3:"Télécharger", advTitle:"Avantages", adv1:"Sans filigrane", adv2:"Rapide", adv3:"Gratuit", mp3:"MP3", hd:"1080p", sd:"720p", success:"OK", error:"Erreur", processing:"Chargement...", about:"Outil TikTok moderne." },

    de: { title:"TikTok Download", desc:"Schnell und kostenlos", input:"Link einfügen...", btn:"Download", tutorialTitle:"Anleitung", tutorial1:"Kopieren", tutorial2:"Einfügen", tutorial3:"Download", advTitle:"Vorteile", adv1:"Kein Wasserzeichen", adv2:"Schnell", adv3:"Gratis", mp3:"MP3", hd:"1080p", sd:"720p", success:"OK", error:"Fehler", processing:"Lädt...", about:"Moderner TikTok Downloader." },

    pt: { title:"Baixar TikTok", desc:"Rápido e grátis", input:"Cole link...", btn:"Baixar", tutorialTitle:"Tutorial", tutorial1:"Copiar", tutorial2:"Colar", tutorial3:"Baixar", advTitle:"Vantagens", adv1:"Sem marca", adv2:"Rápido", adv3:"Grátis", mp3:"MP3", hd:"1080p", sd:"720p", success:"OK", error:"Erro", processing:"Processando...", about:"Downloader TikTok moderno." },

    ar: { title:"تحميل تيك توك", desc:"سريع ومجاني", input:"ضع الرابط...", btn:"تحميل", tutorialTitle:"طريقة", tutorial1:"نسخ", tutorial2:"لصق", tutorial3:"تحميل", advTitle:"مميزات", adv1:"بدون علامة", adv2:"سريع", adv3:"مجاني", mp3:"MP3", hd:"1080p", sd:"720p", success:"تم", error:"فشل", processing:"جارٍ التحميل...", about:"أداة حديثة." },

    hi: { title:"TikTok डाउनलोड", desc:"तेज़ और मुफ्त", input:"लिंक डालें...", btn:"डाउनलोड", tutorialTitle:"कैसे करें", tutorial1:"कॉपी", tutorial2:"पेस्ट", tutorial3:"डाउनलोड", advTitle:"फायदे", adv1:"बिना वॉटरमार्क", adv2:"तेज़", adv3:"फ्री", mp3:"MP3", hd:"1080p", sd:"720p", success:"सफल", error:"विफल", processing:"लोड हो रहा...", about:"आधुनिक टूल।" },

    ja: { title:"TikTokダウンロード", desc:"高速無料", input:"リンク貼る...", btn:"ダウンロード", tutorialTitle:"使い方", tutorial1:"コピー", tutorial2:"貼り付け", tutorial3:"ダウンロード", advTitle:"利点", adv1:"透かしなし", adv2:"高速", adv3:"無料", mp3:"MP3", hd:"1080p", sd:"720p", success:"成功", error:"失敗", processing:"処理中...", about:"高品質ツール。" },

    zh: { title:"下载TikTok", desc:"快速免费", input:"粘贴链接...", btn:"下载", tutorialTitle:"教程", tutorial1:"复制", tutorial2:"粘贴", tutorial3:"下载", advTitle:"优势", adv1:"无水印", adv2:"快速", adv3:"免费", mp3:"MP3", hd:"1080p", sd:"720p", success:"成功", error:"失败", processing:"处理中...", about:"现代工具。" }
  }

  // 🌍 AUTO DETECT NEGARA
  useEffect(() => {
    const detectLang = async () => {
      try {
        const res = await axios.get("https://ipapi.co/json/")
        const country = res.data.country_code

        const mapLang = {
          ID: "id",
          US: "en",
          ES: "es",
          FR: "fr",
          DE: "de",
          BR: "pt",
          SA: "ar",
          IN: "hi",
          JP: "ja",
          CN: "zh"
        }

        setLang(mapLang[country] || "en")

      } catch {
        const code = navigator.language.slice(0,2)
        setLang(languages[code] ? code : "en")
      }
    }

    detectLang()
  }, [])

  const t = languages[lang]

  // 🔽 FETCH
  const handleDownload = async () => {
    if (!url) return setNotif("❗ Input kosong")

    setLoading(true)
    setNotif(t.processing)

    try {
      const res = await axios.get('http://localhost:3000/download', {
        params: { url }
      })
      setData(res.data)
      setNotif(t.success)
    } catch {
      setNotif(t.error)
    }

    setLoading(false)
    setTimeout(() => setNotif(''), 3000)
  }

  const download720 = () => {
    window.open(`http://localhost:3000/download-720?url=${encodeURIComponent(data.video)}`)
  }

  const download1080 = () => {
    window.open(`http://localhost:3000/download-1080?url=${encodeURIComponent(url)}`)
  }

  const convertMP3 = () => {
    window.open(`http://localhost:3000/mp3?url=${encodeURIComponent(url)}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-emerald-400 text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center p-4 max-w-6xl mx-auto">
        <h1 className="font-bold text-xl">SITIK</h1>

        <div className="relative">
          {/* BUTTON */}
          <button
            onClick={() => setOpenLang(!openLang)}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-xl shadow-md hover:scale-105 transition duration-200"
          >
            <FaGlobe className="text-green-600" />
            <span className="font-medium">{languageNames[lang]}</span>
          </button>

          {/* DROPDOWN */}
          {openLang && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 mt-2 bg-white text-black rounded-xl shadow-xl w-52 z-50 overflow-hidden"
            >
              {Object.keys(languages).map(l => (
                <div
                  key={l}
                  onClick={() => {
                    setLang(l)
                    setOpenLang(false)
                  }}
                  className={`px-4 py-2 cursor-pointer flex justify-between items-center transition
                    ${lang === l ? "bg-green-100 font-semibold" : "hover:bg-gray-100"}
                  `}
                >
                  <span>{languageNames[l]}</span>
                  {lang === l && (
                    <span className="text-green-600 font-bold">✔</span>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* HERO */}
      <div className="text-center px-4">
        <h1 className="text-3xl font-bold">{t.title}</h1>
        <p className="mt-2">{t.desc}</p>
      </div>

      {/* CARD */}
      <div className="flex justify-center mt-6 px-4">
        <motion.div className="bg-white/90 backdrop-blur-md text-black p-6 rounded-2xl w-full max-w-md shadow-2xl">

          <input
            value={url}
            onChange={(e)=>setUrl(e.target.value)}
            placeholder={t.input}
            className="w-full p-3 border rounded mb-3"
          />

          <button onClick={handleDownload} className="w-full bg-green-600 text-white p-3 rounded mb-3">
            <FaDownload className="inline mr-2"/> {t.btn}
          </button>

          {notif && (
            <div className="bg-green-100 text-green-800 p-2 rounded text-sm mb-2">
              {notif}
            </div>
          )}

          {data && (
            <>
              <img src={data.thumbnail} className="mx-auto mb-3 rounded"/>

              <button onClick={download720} className="w-full bg-green-600 text-white p-2 mb-2">
                {t.sd}
              </button>

              <button onClick={download1080} className="w-full bg-green-600 text-white p-2 mb-2">
                {t.hd}
              </button>

              <button onClick={convertMP3} className="w-full bg-green-600 text-white p-2 mb-2">
                <FaMusic className="inline mr-2"/> {t.mp3}
              </button>
            </>
          )}
        </motion.div>
      </div>

      {/* ABOUT */}
      <div className="max-w-4xl mx-auto mt-10 px-4">
        <div className="bg-white text-black p-6 rounded-2xl shadow">
          {t.about}
        </div>
      </div>

      {/* TUTORIAL + ADV */}
      <div className="max-w-4xl mx-auto mt-6 px-4 space-y-4">

        <div className="bg-white text-black p-6 rounded-2xl shadow">
          <h2 className="font-bold mb-2">{t.tutorialTitle}</h2>
          <ol className="list-decimal ml-5">
            <li>{t.tutorial1}</li>
            <li>{t.tutorial2}</li>
            <li>{t.tutorial3}</li>
          </ol>
        </div>

        <div className="bg-white text-black p-6 rounded-2xl shadow">
          <h2 className="font-bold mb-2">{t.advTitle}</h2>
          <ul>
            <li className="flex gap-2"><FaCheckCircle className="text-green-500"/> {t.adv1}</li>
            <li className="flex gap-2"><FaCheckCircle className="text-green-500"/> {t.adv2}</li>
            <li className="flex gap-2"><FaCheckCircle className="text-green-500"/> {t.adv3}</li>
          </ul>
        </div>

      </div>

      {/* FOOTER */}
      <div className="bg-green-900 mt-10 p-6 text-center text-sm">
        © 2026 SITIK
      </div>

    </div>
  )
}