
// ============================================================================
// NUTRI-LOG FOOD DATABASE
// ============================================================================
// このファイルは食事データを定義します。
// 新しい食材を追加したい場合は、以下のリストに追記してください。
// ============================================================================

window.foodDatabase = [
    // 穀類
    { name: "白米 (炊飯前)", aliases: "米,コメ,ライス", calories: 356, protein: 6.1, fat: 0.9, carb: 77.1, vit: { "ビタミンB1": 0.08, "ビタミンB2": 0.02 }, min: { "鉄": 0.8, "亜鉛": 1.4 }, units: { "合": 150 } },
    { name: "ご飯 (白米・炊飯後)", aliases: "ライス,ごはん", calories: 156, protein: 2.5, fat: 0.3, carb: 37.1, vit: { "ビタミンB1": 0.02, "ビタミンB2": 0.01 }, min: { "鉄": 0.1, "亜鉛": 0.6 }, units: { "茶碗1杯": 150, "大盛り": 250 } },
    { name: "食パン", aliases: "パン", calories: 248, protein: 8.9, fat: 4.1, carb: 46.4, vit: { "ビタミンB1": 0.07, "ビタミンB2": 0.05 }, min: { "ナトリウム (食塩相当量)": 1.3, "鉄": 0.5 }, units: { "6枚切り1枚": 60, "8枚切り1枚": 45 } },
    { name: "うどん (ゆで)", aliases: "饂飩", calories: 95, protein: 2.6, fat: 0.4, carb: 21.6, vit: {}, min: { "ナトリウム (食塩相当量)": 0.3 }, units: { "1玉": 230 } },
    { name: "そば (ゆで)", aliases: "蕎麦", calories: 130, protein: 4.8, fat: 0.7, carb: 26.0, vit: { "ビタミンB1": 0.06 }, min: { "マグネシウム": 28 }, units: { "1玉": 200 } },
    { name: "パスタ (乾麺)", aliases: "スパゲッティ", calories: 347, protein: 12.9, fat: 2.2, carb: 72.2, vit: { "ビタミンB1": 0.18, "ビタミンB2": 0.08 }, min: { "鉄": 1.4, "亜鉛": 1.7 }, units: { "1束": 100 } },
    { name: "オートミール", aliases: "えん麦", calories: 350, protein: 13.7, fat: 5.7, carb: 69.1, vit: { "ビタミンB1": 0.2, "鉄": 3.9 }, min: { "鉄": 3.9, "カルシウム": 47 }, units: { "1食分": 30 } },

    // 野菜・きのこ
    { name: "キャベツ", aliases: "きゃべつ", calories: 21, protein: 1.3, fat: 0.2, carb: 5.2, vit: { "ビタミンC": 41, "ビタミンK": 78, "葉酸": 66 }, min: { "カリウム": 200, "カルシウム": 43 }, units: { "玉": 1000, "葉": 50 } },
    { name: "レタス", aliases: "れたす", calories: 11, protein: 0.6, fat: 0.1, carb: 2.8, vit: { "ビタミンC": 5, "ビタミンK": 29, "葉酸": 73 }, min: { "カリウム": 200 }, units: { "玉": 300, "葉": 30 } },
    { name: "トマト", aliases: "とまと", calories: 20, protein: 0.7, fat: 0.1, carb: 4.7, vit: { "ビタミンC": 15, "ビタミンA": 540, "ビタミンE": 0.9 }, min: { "カリウム": 210 }, units: { "個(中)": 150, "個(小)": 100 } },
    { name: "きゅうり", aliases: "胡瓜", calories: 13, protein: 1.0, fat: 0.1, carb: 3.0, vit: { "ビタミンC": 14, "ビタミンK": 34 }, min: { "カリウム": 200 }, units: { "本": 100 } },
    { name: "にんじん", aliases: "人参,ニンジン", calories: 35, protein: 0.7, fat: 0.1, carb: 8.7, vit: { "ビタミンA": 1400, "カリウム": 300 }, min: { "カリウム": 300 }, units: { "本(中)": 150, "本(小)": 100 } },
    { name: "たまねぎ", aliases: "玉ねぎ,タマネギ", calories: 33, protein: 1.0, fat: 0.1, carb: 8.4, vit: { "ビタミンB1": 0.03, "ビタミンC": 8 }, min: { "カリウム": 150 }, units: { "個(中)": 200, "個(大)": 250 } },
    { name: "じゃがいも", aliases: "ジャガイモ,ポテト", calories: 59, protein: 1.8, fat: 0.1, carb: 17.3, vit: { "ビタミンC": 28, "ビタミンB1": 0.09 }, min: { "カリウム": 410 }, units: { "個(中)": 150 } },
    { name: "ほうれん草", aliases: "法蓮草", calories: 18, protein: 2.2, fat: 0.4, carb: 3.1, vit: { "ビタミンA": 350, "ビタミンC": 35, "葉酸": 210 }, min: { "鉄": 2.0, "カリウム": 690 }, units: { "束": 200 } },
    { name: "ブロッコリー", aliases: "", calories: 37, protein: 5.4, fat: 0.6, carb: 6.6, vit: { "ビタミンC": 140, "葉酸": 220, "ビタミンK": 210 }, min: { "カリウム": 460 }, units: { "房": 300 } },
    { name: "もやし", aliases: "", calories: 15, protein: 1.7, fat: 0.1, carb: 2.6, vit: { "葉酸": 41 }, min: { "カリウム": 69 }, units: { "袋": 200 } },
    { name: "しめじ", aliases: "きのこ", calories: 22, protein: 2.7, fat: 0.6, carb: 4.8, vit: { "ビタミンD": 0.5, "ナイアシン": 6.8 }, min: { "カリウム": 380 }, units: { "パック": 100 } },
    { name: "えのき", aliases: "きのこ", calories: 34, protein: 2.7, fat: 0.5, carb: 7.6, vit: { "ビタミンB1": 0.24, "ナイアシン": 6.8 }, min: { "カリウム": 340 }, units: { "袋": 100 } },

    // 果物
    { name: "バナナ", aliases: "", calories: 93, protein: 1.1, fat: 0.2, carb: 22.5, vit: { "ビタミンB6": 0.38, "葉酸": 26 }, min: { "カリウム": 360 }, units: { "本": 150 } },
    { name: "りんご", aliases: "林檎", calories: 56, protein: 0.2, fat: 0.1, carb: 15.5, vit: { "ビタミンC": 4 }, min: { "カリウム": 120 }, units: { "個": 300 } },
    { name: "みかん", aliases: "蜜柑", calories: 49, protein: 0.7, fat: 0.1, carb: 12.0, vit: { "ビタミンC": 32 }, min: { "カリウム": 130 }, units: { "個": 80 } },

    // 肉類
    { name: "鶏むね肉 (皮なし)", aliases: "チキン,とりむね", calories: 113, protein: 23.3, fat: 1.9, carb: 0.1, vit: { "ビタミンB6": 0.64, "ナイアシン": 10.8 }, min: { "カリウム": 340 }, units: { "枚": 250 } },
    { name: "鶏もも肉 (皮つき)", aliases: "チキン,とりもも", calories: 229, protein: 16.6, fat: 16.9, carb: 0.0, vit: { "ビタミンB2": 0.19, "ビタミンA": 36 }, min: { "鉄": 0.6, "亜鉛": 1.6 }, units: { "枚": 250 } },
    { name: "豚バラ肉", aliases: "ポーク,ぶたばら", calories: 366, protein: 14.4, fat: 35.4, carb: 0.1, vit: { "ビタミンB1": 0.51 }, min: { "亜鉛": 1.8 }, units: { "枚": 30 } },
    { name: "豚ロース肉", aliases: "ポーク,とんかつ", calories: 248, protein: 19.3, fat: 19.2, carb: 0.2, vit: { "ビタミンB1": 0.69 }, min: { "亜鉛": 2.2 }, units: { "枚": 100 } },
    { name: "牛バラ肉", aliases: "ビーフ", calories: 335, protein: 14.0, fat: 31.0, carb: 0.2, vit: { "ビタミンB12": 1.2 }, min: { "鉄": 1.5, "亜鉛": 3.0 }, units: {} },
    { name: "牛もも肉", aliases: "ビーフ", calories: 157, protein: 20.7, fat: 9.6, carb: 0.4, vit: { "ビタミンB12": 1.1 }, min: { "鉄": 2.6, "亜鉛": 4.6 }, units: {} },
    { name: "ソーセージ", aliases: "ウインナー", calories: 319, protein: 12.2, fat: 28.5, carb: 3.1, vit: {}, min: { "ナトリウム (食塩相当量)": 2.0, "リン": 140 }, units: { "本": 20 } },
    { name: "ハム", aliases: "ロースハム", calories: 196, protein: 16.5, fat: 13.9, carb: 1.2, vit: { "ビタミンB1": 0.39 }, min: { "ナトリウム (食塩相当量)": 2.5, "リン": 250 }, units: { "枚": 15 } },
    { name: "ベーコン", aliases: "", calories: 400, protein: 12.9, fat: 39.1, carb: 0.3, vit: {}, min: { "ナトリウム (食塩相当量)": 2.0, "リン": 180 }, units: { "枚(ハーフ)": 8, "枚(ロング)": 18 } },
    { name: "ランチョンミート", aliases: "スパム,SPAM", calories: 300, protein: 12.5, fat: 26.0, carb: 2.0, vit: {}, min: { "ナトリウム (食塩相当量)": 2.2 }, units: { "缶": 340, "スライス": 40 } },

    // 魚介類
    { name: "鮭", aliases: "サケ,サーモン", calories: 124, protein: 22.3, fat: 4.1, carb: 0.0, vit: { "ビタミンD": 32, "ビタミンB12": 5.9, "ビタミンE": 4.6 }, min: { "カリウム": 360 }, units: { "切れ": 80 } },
    { name: "鯖", aliases: "サバ", calories: 211, protein: 20.6, fat: 16.8, carb: 0.3, vit: { "ビタミンD": 5.1, "ビタミンB12": 10.6, "ビタミンE": 1.4 }, min: { "鉄": 1.2, "カルシウム": 6 }, units: { "切れ": 100 } },
    { name: "ツナ缶 (油漬け)", aliases: "シーチキン", calories: 265, protein: 17.7, fat: 21.4, carb: 0.1, vit: { "ビタミンE": 8.1, "ビタミンK": 46 }, min: {}, units: { "缶": 70 } },
    { name: "ツナ缶 (水煮)", aliases: "ノンオイル", calories: 70, protein: 16.0, fat: 0.7, carb: 0.2, vit: { "ナイアシン": 11.0 }, min: {}, units: { "缶": 70 } },
    { name: "風味かまぼこ", aliases: "カニカマ,かにかま", calories: 89, protein: 12.1, fat: 0.5, carb: 9.3, vit: {}, min: { "ナトリウム (食塩相当量)": 2.2, "カルシウム": 120 }, units: { "本": 10, "本(ロング)": 30 } },

    // 卵・乳製品・大豆製品
    { name: "鶏卵 (全卵)", aliases: "たまご,エッグ", calories: 142, protein: 12.2, fat: 10.2, carb: 0.3, vit: { "ビタミンA": 150, "ビタミンD": 1.8, "ビタミンB2": 0.37 }, min: { "鉄": 1.8, "ナトリウム (食塩相当量)": 0.3 }, units: { "個": 50 } },
    { name: "牛乳", aliases: "ミルク", calories: 61, protein: 3.3, fat: 3.8, carb: 4.8, vit: { "ビタミンB2": 0.15, "ビタミンA": 38 }, min: { "カルシウム": 110, "カリウム": 150 }, units: { "杯": 200, "パック": 1000 } },
    { name: "ヨーグルト (プレーン)", aliases: "", calories: 56, protein: 3.6, fat: 3.0, carb: 4.9, vit: { "ビタミンB2": 0.14 }, min: { "カルシウム": 120 }, units: { "カップ": 100 } },
    { name: "チーズ (プロセス)", aliases: "", calories: 313, protein: 22.7, fat: 26.0, carb: 1.3, vit: { "ビタミンA": 260, "ビタミンB2": 0.36 }, min: { "カルシウム": 630, "ナトリウム (食塩相当量)": 2.8 }, units: { "枚(スライス)": 18, "個(6P)": 18 } },
    { name: "木綿豆腐", aliases: "とうふ", calories: 73, protein: 7.0, fat: 4.9, carb: 1.5, vit: { "ビタミンE": 0.9 }, min: { "カルシウム": 93, "マグネシウム": 130, "鉄": 1.5 }, units: { "丁": 300, "パック(小)": 150 } },
    { name: "納豆", aliases: "なっとう", calories: 190, protein: 16.5, fat: 10.0, carb: 12.1, vit: { "ビタミンK": 600, "葉酸": 120, "ビタミンB2": 0.25 }, min: { "鉄": 3.3, "カリウム": 660 }, units: { "パック": 40 } },

    // 調味料
    { name: "濃口醤油", aliases: "しょうゆ", calories: 71, protein: 7.7, fat: 0, carb: 7.9, vit: {}, min: { "ナトリウム (食塩相当量)": 14.5 }, units: { "大さじ": 18, "小さじ": 6 } },
    { name: "味噌 (淡色辛みそ)", aliases: "みそ", calories: 187, protein: 11.6, fat: 5.6, carb: 23.3, vit: {}, min: { "ナトリウム (食塩相当量)": 12.4 }, units: { "大さじ": 18, "小さじ": 6 } },
    { name: "マヨネーズ (全卵)", aliases: "", calories: 669, protein: 1.5, fat: 75.3, carb: 3.6, vit: {}, min: { "ナトリウム (食塩相当量)": 2.3 }, units: { "大さじ": 12, "小さじ": 4 } },
    { name: "ケチャップ", aliases: "", calories: 106, protein: 1.6, fat: 0.2, carb: 25.6, vit: {}, min: { "ナトリウム (食塩相当量)": 3.0, "カリウム": 380 }, units: { "大さじ": 15, "小さじ": 5 } },
    { name: "食用油", aliases: "サラダ油,オリーブオイル,ごま油", calories: 884, protein: 0, fat: 100, carb: 0, vit: { "ビタミンE": 15 }, min: {}, units: { "大さじ": 12, "小さじ": 4 } },
    { name: "砂糖 (上白糖)", aliases: "さとう", calories: 384, protein: 0, fat: 0, carb: 99.3, vit: {}, min: {}, units: { "大さじ": 9, "小さじ": 3 } },
    { name: "塩", aliases: "食塩", calories: 0, protein: 0, fat: 0, carb: 0, vit: {}, min: { "ナトリウム (食塩相当量)": 99.5 }, units: { "小さじ": 6, "ひとつまみ": 1 } },
    { name: "ナンプラー", aliases: "魚醤,ヌクマム", calories: 61, protein: 4.8, fat: 0, carb: 10.5, vit: {}, min: { "ナトリウム (食塩相当量)": 23.0 }, units: { "大さじ": 18, "小さじ": 6 } },
    { name: "オイスターソース", aliases: "牡蠣油", calories: 107, protein: 4.5, fat: 0.1, carb: 22.0, vit: {}, min: { "ナトリウム (食塩相当量)": 10.5 }, units: { "大さじ": 18, "小さじ": 6 } },
    { name: "コチュジャン", aliases: "", calories: 250, protein: 4.0, fat: 2.0, carb: 55.0, vit: {}, min: { "ナトリウム (食塩相当量)": 6.0 }, units: { "大さじ": 18, "小さじ": 6 } },
    { name: "カレールウ", aliases: "カレー粉", calories: 489, protein: 6.0, fat: 34.1, carb: 39.8, vit: {}, min: { "ナトリウム (食塩相当量)": 9.5 }, units: { "皿分": 20, "箱": 100 } }
];
