/**
 * Gemini TTS 利用可能な音声一覧
 * エラーメッセージから取得した利用可能な音声名
 */

export interface VoiceOption {
  id: string;
  name: string;
  gender: 'male' | 'female';
  description: string;
}

export const AVAILABLE_VOICES: VoiceOption[] = [
  // 女性音声
  { id: 'kore', name: 'Kore', gender: 'female', description: '自然な女性音声' },
  { id: 'callirrhoe', name: 'Callirrhoe', gender: 'female', description: '明るい女性音声' },
  { id: 'aoede', name: 'Aoede', gender: 'female', description: '優しい女性音声' },
  { id: 'achernar', name: 'Achernar', gender: 'female', description: '落ち着いた女性音声' },
  { id: 'achird', name: 'Achird', gender: 'female', description: '上品な女性音声' },
  { id: 'algenib', name: 'Algenib', gender: 'female', description: 'クリアな女性音声' },
  { id: 'algieba', name: 'Algieba', gender: 'female', description: '温かい女性音声' },
  { id: 'alnilam', name: 'Alnilam', gender: 'female', description: '柔らかい女性音声' },
  { id: 'autonoe', name: 'Autonoe', gender: 'female', description: '爽やかな女性音声' },
  { id: 'despina', name: 'Despina', gender: 'female', description: '親しみやすい女性音声' },
  { id: 'enceladus', name: 'Enceladus', gender: 'female', description: '穏やかな女性音声' },
  { id: 'erinome', name: 'Erinome', gender: 'female', description: '美しい女性音声' },
  { id: 'gacrux', name: 'Gacrux', gender: 'female', description: '力強い女性音声' },
  { id: 'laomedeia', name: 'Laomedeia', gender: 'female', description: '洗練された女性音声' },
  { id: 'leda', name: 'Leda', gender: 'female', description: '魅力的な女性音声' },
  { id: 'pulcherrima', name: 'Pulcherrima', gender: 'female', description: 'エレガントな女性音声' },
  { id: 'rasalgethi', name: 'Rasalgethi', gender: 'female', description: '知的な女性音声' },
  { id: 'sadachbia', name: 'Sadachbia', gender: 'female', description: '朗らかな女性音声' },
  { id: 'sadaltager', name: 'Sadaltager', gender: 'female', description: '品のある女性音声' },
  { id: 'schedar', name: 'Schedar', gender: 'female', description: '威厳のある女性音声' },
  { id: 'sulafat', name: 'Sulafat', gender: 'female', description: '上品な女性音声' },
  { id: 'vindemiatrix', name: 'Vindemiatrix', gender: 'female', description: '洗練された女性音声' },
  { id: 'zephyr', name: 'Zephyr', gender: 'female', description: '軽やかな女性音声' },
  { id: 'zubenelgenubi', name: 'Zubenelgenubi', gender: 'female', description: '神秘的な女性音声' },

  // 男性音声
  { id: 'charon', name: 'Charon', gender: 'male', description: '落ち着いた男性音声' },
  { id: 'orus', name: 'Orus', gender: 'male', description: '力強い男性音声' },
  { id: 'puck', name: 'Puck', gender: 'male', description: '明るい男性音声' },
  { id: 'fenrir', name: 'Fenrir', gender: 'male', description: '威厳のある男性音声' },
  { id: 'iapetus', name: 'Iapetus', gender: 'male', description: '深みのある男性音声' },
  { id: 'umbriel', name: 'Umbriel', gender: 'male', description: '穏やかな男性音声' },
];

/**
 * デフォルト音声
 */
export const DEFAULT_VOICE = 'kore';

/**
 * 音声を性別でフィルタリング
 */
export const getVoicesByGender = (gender: 'male' | 'female'): VoiceOption[] => {
  return AVAILABLE_VOICES.filter(voice => voice.gender === gender);
};

/**
 * 音声IDから音声情報を取得
 */
export const getVoiceById = (id: string): VoiceOption | undefined => {
  return AVAILABLE_VOICES.find(voice => voice.id === id);
};

/**
 * 推奨音声（よく使われる音声）
 */
export const RECOMMENDED_VOICES: VoiceOption[] = [
  AVAILABLE_VOICES.find(v => v.id === 'kore')!,
  AVAILABLE_VOICES.find(v => v.id === 'charon')!,
  AVAILABLE_VOICES.find(v => v.id === 'callirrhoe')!,
  AVAILABLE_VOICES.find(v => v.id === 'orus')!,
  AVAILABLE_VOICES.find(v => v.id === 'aoede')!,
  AVAILABLE_VOICES.find(v => v.id === 'puck')!,
].filter(Boolean);
