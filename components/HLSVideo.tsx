'use client'

import { useEffect, useRef, useState } from 'react'
import Hls from 'hls.js'
import { Play, Volume2, Maximize } from 'lucide-react'

interface HLSVideoProps {
  videoUrl?: string
  poster?: string
  title?: string
}

/**
 * HLS 视频播放器组件
 * 
 * 用于播放房贷知识讲解视频
 * 支持 m3u8 格式的直播流和点播
 */
export function HLSVideo({ 
  videoUrl = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', // 测试视频
  poster = '/poster.jpg',
  title = '房贷知识讲解'
}: HLSVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // 检查浏览器是否支持 HLS
    if (Hls.isSupported()) {
      const hls = new Hls({
        debug: false,
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 90,
      })

      hls.loadSource(videoUrl)
      hls.attachMedia(video)

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log('HLS manifest loaded')
      })

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          console.error('HLS error:', data)
          setError('视频加载失败，请检查网络连接')
          
          // 尝试恢复
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad()
              break
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError()
              break
            default:
              hls.destroy()
              break
          }
        }
      })

      return () => {
        hls.destroy()
      }
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari 原生支持 HLS
      video.src = videoUrl
    } else {
      setError('您的浏览器不支持 HLS 播放')
    }
  }, [videoUrl])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const toggleFullscreen = () => {
    const video = videoRef.current
    if (!video) return

    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      video.requestFullscreen()
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Play className="w-5 h-5 text-blue-500" />
          {title}
        </h3>
      </div>

      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          className="w-full h-full"
          poster={poster}
          controls={false}
          playsInline
        />

        {/* 自定义控制栏 */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 hover:opacity-100 transition-opacity">
          <div className="flex items-center justify-between">
            <button
              onClick={togglePlay}
              className="p-2 text-white hover:bg-white/20 rounded-full transition-colors"
            >
              {isPlaying ? (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <Play className="w-6 h-6" />
              )}
            </button>

            <div className="flex items-center gap-4">
              <Volume2 className="w-5 h-5 text-white" />
              <button
                onClick={toggleFullscreen}
                className="p-2 text-white hover:bg-white/20 rounded-full transition-colors"
              >
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80">
            <div className="text-center text-white p-4">
              <p className="text-lg font-medium mb-2">⚠️ {error}</p>
              <p className="text-sm text-gray-300">请检查网络连接或稍后重试</p>
            </div>
          </div>
        )}

        {/* 播放按钮覆盖层 */}
        {!isPlaying && !error && (
          <div 
            className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/40"
            onClick={togglePlay}
          >
            <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <Play className="w-10 h-10 text-gray-900 ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* 视频信息 */}
      <div className="p-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          了解房贷基础知识，帮助您做出更明智的决策
        </p>
        
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            时长：5:20
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            观看次数：1.2 万
          </span>
        </div>
      </div>
    </div>
  )
}
