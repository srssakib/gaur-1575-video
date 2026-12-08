#!/usr/bin/env bash
set -euo pipefail

python -m pip install --quiet edge-tts
mkdir -p public out

# Bangla narration for the first Short. Voice is generated during the GitHub Actions run.
python -m edge_tts \
  --voice bn-BD-PradeepNeural \
  --rate=-4% \
  --text "বাংলাদেশের বগুড়ায় আছে এক প্রাচীন নগরীর ধ্বংসাবশেষ—মহাস্থানগড়। প্রত্নতাত্ত্বিকদের মতে, এখানেই ছিল প্রাচীন পুণ্ড্রনগর। ইউনেস্কোর তথ্য অনুযায়ী, করতোয়া নদীর তীরে এই নগরকেন্দ্র গড়ে ওঠে খ্রিস্টপূর্ব চতুর্থ থেকে তৃতীয় শতকে। ১৯৩১ সালে এখানে পাওয়া যায় ব্রাহ্মী লিপিতে লেখা একটি প্রাচীন শিলালিপি। এতে দুর্যোগে বিপদগ্রস্ত মানুষের জন্য খাদ্য ও প্রয়োজনীয় সামগ্রী মজুত রাখার নির্দেশের কথা রয়েছে। চারপাশের দুর্গপ্রাচীর, ঢিবি আর প্রত্ননিদর্শন আজও মনে করিয়ে দেয়—বাংলার ইতিহাস কত গভীর।" \
  --write-media public/narration.mp3
