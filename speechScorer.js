/* ===================================================================
   MODULE: SPEECH RECOGNITION & SCORING
   Dùng Web Speech API (SpeechRecognition) có sẵn trong trình duyệt
   để nhận diện giọng nói và so khớp với câu mẫu, từ đó chấm điểm.

   Lưu ý: Web Speech API hoạt động tốt nhất trên Chrome/Edge.
   Không cần API key, không cần server — chạy hoàn toàn phía client.
   =================================================================== */

class PronunciationScorer {
  constructor() {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.isSupported = !!SpeechRecognitionAPI;
    this.recognition = null;
    this.isListening = false;

    if (this.isSupported) {
      this.recognition = new SpeechRecognitionAPI();
      this.recognition.lang = "en-US";
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 3;
      this.recognition.continuous = false;
    }
  }

  /**
   * Bắt đầu ghi âm và nhận diện.
   * @param {function} onResult - callback(transcript, alternatives)
   * @param {function} onError - callback(error)
   * @param {function} onEnd - callback() khi kết thúc ghi âm
   */
  start(onResult, onError, onEnd) {
    if (!this.isSupported) {
      onError("not-supported");
      return;
    }
    if (this.isListening) return;

    this.recognition.onresult = (event) => {
      const results = event.results[0];
      const transcript = results[0].transcript;
      const alternatives = Array.from(results).map(r => r.transcript);
      onResult(transcript, alternatives);
    };

    this.recognition.onerror = (event) => {
      onError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };

    try {
      this.recognition.start();
      this.isListening = true;
    } catch (e) {
      onError("start-failed");
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }

  /**
   * So sánh câu nói được với câu mẫu, trả về điểm số và chi tiết từng từ.
   * Dùng thuật toán Levenshtein distance ở cấp độ từ để tính độ tương đồng,
   * vì so khớp ký tự đơn thuần không phản ánh đúng phát âm theo từ.
   */
  static score(targetText, spokenText) {
    const normalize = (s) =>
      s
        .toLowerCase()
        .replace(/[.,!?;:'"]/g, "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    const targetWords = normalize(targetText);
    const spokenWords = normalize(spokenText);

    // Levenshtein distance ở cấp từ
    const dp = Array(targetWords.length + 1)
      .fill(null)
      .map(() => Array(spokenWords.length + 1).fill(0));

    for (let i = 0; i <= targetWords.length; i++) dp[i][0] = i;
    for (let j = 0; j <= spokenWords.length; j++) dp[0][j] = j;

    for (let i = 1; i <= targetWords.length; i++) {
      for (let j = 1; j <= spokenWords.length; j++) {
        if (targetWords[i - 1] === spokenWords[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
      }
    }

    const distance = dp[targetWords.length][spokenWords.length];
    const maxLen = Math.max(targetWords.length, spokenWords.length, 1);
    const similarity = Math.max(0, 1 - distance / maxLen);
    const percentScore = Math.round(similarity * 100);

    // Đánh dấu từng từ trong target là khớp/không khớp (so khớp đơn giản theo vị trí + tồn tại)
    const spokenSet = new Set(spokenWords);
    const wordDetails = targetWords.map((w) => ({
      word: w,
      matched: spokenSet.has(w),
    }));

    let verdict, verdictColor;
    if (percentScore >= 90) {
      verdict = "Xuất sắc";
      verdictColor = "success";
    } else if (percentScore >= 70) {
      verdict = "Tốt, cần luyện thêm";
      verdictColor = "warning";
    } else {
      verdict = "Cần luyện lại";
      verdictColor = "danger";
    }

    return {
      score: percentScore,
      verdict,
      verdictColor,
      wordDetails,
      spokenText,
    };
  }
}
