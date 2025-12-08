import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const violet = {
  50: '#f8f7ff',
  100: '#f1efff',
  200: '#e4dffd',
  300: '#d4c7fb',
  400: '#b9a7f6',
  500: '#9b87f5', // 포인트: 라벤더
  600: '#7c64e4',
  700: '#6547cf',
  800: '#5237a9',
  900: '#422f86',
}

const blue = {
  50: '#EEF4FF',
  100: '#DCE8FF',
  200: '#B9CFFF',
  300: '#8DB3FF',
  400: '#6B9BFF',
  500: '#4F8BFF', // ✅ 메인 포인트
  600: '#3B76E6',
  700: '#2F5FCC',
  800: '#2549A3',
  900: '#1E3A8A',
}

export default definePreset(Aura, {
  semantic: {
    primary: violet,
  },
})
