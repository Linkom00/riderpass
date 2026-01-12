'use client'

import { useState } from 'react'

export default function Home() {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    if (value.length <= 11) {
      setPhoneNumber(value)
    }
  }

  const formatPhoneNumber = (value: string) => {
    if (value.length <= 3) return value
    if (value.length <= 7) return `${value.slice(0, 3)}-${value.slice(3)}`
    return `${value.slice(0, 3)}-${value.slice(3, 7)}-${value.slice(7)}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (phoneNumber.length < 10) {
      alert('올바른 휴대폰 번호를 입력해주세요.')
      return
    }

    setIsSubmitting(true)
    // TODO: API 호출 로직 추가
    setTimeout(() => {
      setIsSubmitting(false)
      alert('문이 열렸습니다.')
      setPhoneNumber('')
    }, 1000)
  }

  const handleReservation = () => {
    // TODO: 사전 예약 로직 추가
    alert('사전 예약 기능이 곧 제공될 예정입니다.')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 flex flex-col">
      {/* 중앙 컨텐츠 영역 */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pb-32 sm:pb-24">
        {/* 메인 타이틀 */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 sm:mb-12 md:mb-16 text-center leading-tight px-2">
          입주민과 라이더 모두를 위한<br />
          스마트 배달 존, 라이더패스
        </h1>

        {/* 휴대폰 번호 입력 */}
        <div className="w-full max-w-md px-2">
          <input
            type="tel"
            value={formatPhoneNumber(phoneNumber)}
            onChange={handlePhoneChange}
            placeholder="휴대폰 번호를 입력하세요"
            className="w-full px-4 sm:px-6 py-3 sm:py-4 text-base sm:text-lg border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white text-gray-900"
            maxLength={13}
            disabled={isSubmitting}
          />
        </div>
      </div>

      {/* 하단 고정 사전 예약하기 버튼 */}
      <button
        onClick={handleReservation}
        className="w-full py-4 sm:py-5 md:py-6 bg-blue-600 text-white text-lg sm:text-xl md:text-2xl font-semibold transition-all duration-200 hover:bg-blue-700 active:bg-blue-800 shadow-lg touch-manipulation"
      >
        사전 예약하기
      </button>
    </main>
  )
}
