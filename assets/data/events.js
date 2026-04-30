window.EVENT_DATA = [
    {
        "id": "important_01_target_search",
        "day": 2,
        "time": "19:40",
        "category": "important",
        "pose": "phone",
        "slot": "sofa",
        "intro": "彼女はソファに寝転がりながらスマホを触っている。\nSNSではなく、地図アプリだった。\n\n駅の周辺を拡大したり戻したりしている。\n見ているのは店でも建物でもない。\n住宅街へ続く、細い路地ばかりだ。",
        "actions": {
            "survey": {
                "text": "画面には住宅街の路地がいくつも表示されている。\n駅から少し離れた細い道。\n街灯の少なそうな裏通り。\n\n彼女はそのあたりを何度も拡大している。",
                "truth": 2,
                "aware": 0,
                "memo": "背景ばかり拡大していた"
            },
            "focus": {
                "text": "一つの路地を拡大したまま止まる。\n住宅街の入口にある細い道だ。\n\n少し奥に入ると、曲がり角がいくつか続いている。",
                "truth": 0,
                "aware": 0,
                "memo": "場所を気にしていた"
            },
            "listen": {
                "text": "「このへん、暗いんだよね」\n\n誰かと話しているわけではない。\n独り言のようだった。",
                "truth": 1,
                "aware": 0,
                "memo": "夜道について呟いた"
            },
            "observe": {
                "text": "彼女は画面を少し離して見直す。\nその道を歩いているところを想像しているみたいだった。",
                "truth": 0,
                "aware": 1,
                "memo": "一瞬こちらを見た気がした"
            }
        },
        "xOffset": -10,
        "yOffset": -26
    },
    {
        "id": "important_02_time_check",
        "day": 4,
        "time": "21:50",
        "category": "important",
        "pose": "phone",
        "slot": "sofa",
        "intro": "彼女はスマホの地図を開いている。\n以前に見ていた住宅街のあたりだ。\n\n今度は地図ではなく、\nルート案内の画面になっている。",
        "actions": {
            "survey": {
                "text": "駅から住宅街へ続く道。\nいくつかルートが表示されている。\n\n彼女はルートを切り替えて、\n所要時間を見比べていた。",
                "truth": 0,
                "aware": 0,
                "memo": "地図を見ていた"
            },
            "focus": {
                "text": "画面の下に表示される時間。\n\n徒歩12分。\n\n別の道に変える。\n\n徒歩9分。",
                "truth": 1,
                "aware": 0,
                "memo": "スマホを隠した"
            },
            "listen": {
                "text": "「……帰りは、こっちかな」\n\n独り言みたいに言う。",
                "truth": 2,
                "aware": 0,
                "memo": "往復時間を数えていた"
            },
            "observe": {
                "text": "彼女はスマホを少し傾けて画面を見ている。\n\nまるで\nその道を急いで歩くところを想像している\nみたいだった。",
                "truth": 0,
                "aware": 1,
                "memo": "条件を見直していた"
            }
        },
        "xOffset": -10,
        "yOffset": -26
    },
    {
        "id": "important_03_tool_prep",
        "day": 5,
        "time": "23:00",
        "category": "important",
        "pose": "idle",
        "slot": "center",
        "intro": "彼女は床にいくつかの物を並べている。\n\n黒いビニール手袋。\n小さなライト。\nそれと、文房具のカッター。",
        "actions": {
            "survey": {
                "text": "彼女はそれらを少しずつ動かして並べ直している。\n急いでいる様子はない。\n\nただ、順番を確認しているようだった。",
                "truth": 0,
                "aware": 0,
                "memo": "ありふれた物を揃えていた"
            },
            "focus": {
                "text": "彼女はカッターを手に取る。\n刃を少しだけ出す。\n\n指で軽く押してみる。\n\nすぐに刃を戻した。",
                "truth": 1,
                "aware": 0,
                "memo": "刃先を確かめていた"
            },
            "listen": {
                "text": "「まあ……これでいいか」\n\n小さくつぶやく。",
                "truth": 0,
                "aware": 1,
                "memo": "物音に反応した"
            },
            "observe": {
                "text": "彼女は並べた物を順番に見ていく。\n\nまるで\n使う手順を頭の中でなぞっている\nみたいだった。",
                "truth": 2,
                "aware": 0,
                "memo": "段取りを確かめていた"
            }
        }
    },
    {
        "id": "important_04_outing_1",
        "day": 6,
        "time": "23:35",
        "category": "important",
        "pose": "sit",
        "slot": "sofa",
        "intro": "彼女はスマホの画面を見ている。\n時刻表示だった。\n\nもう寝ていてもおかしくない時間だ。\n\n少し画面を眺めてから、スマホをポケットにしまう。",
        "actions": {
            "survey": {
                "text": "彼女はソファから立ち上がる。\nそのまま玄関の方へ歩いた。",
                "truth": 0,
                "aware": 0,
                "memo": "夜に出かけていった"
            },
            "focus": {
                "text": "玄関の前でスマホをもう一度見る。\n画面には地図が表示されている。\n\n以前に見ていた住宅街のあたりだった。",
                "truth": 2,
                "aware": 0,
                "memo": "身なりを整えていた"
            },
            "listen": {
                "text": "「ちょっと散歩」\n\n誰に言うでもなく、軽くつぶやく。",
                "truth": 1,
                "aware": 0,
                "memo": "人通りを気にしていた"
            },
            "observe": {
                "text": "彼女は迷う様子もなくドアを開ける。\n\nそして、そのまま外へ出ていった。",
                "truth": 0,
                "aware": 1,
                "memo": "出る前に振り返った"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "important_05_shower_1",
        "day": 6,
        "time": "24:20",
        "category": "important",
        "pose": "shower",
        "slot": "shower",
        "intro": "しばらくして、玄関のドアが開く。\n彼女が戻ってきた。\n\n靴を脱ぐと、部屋に寄ることもなく\nそのまま浴室の方へ向かう。\n\n制服のままだ。",
        "actions": {
            "survey": {
                "text": "浴室のドアが閉まる。\nすぐにシャワーの音が聞こえてくる。\n\n服を脱ぐ様子はなかった。",
                "truth": 0,
                "aware": 1,
                "memo": "床ばかり見ていた"
            },
            "focus": {
                "text": "排水口に流れる水が、少し赤い。\nシャワーの水に混ざりながら\n細い赤い筋がゆっくり流れていく。",
                "truth": 1,
                "aware": 0,
                "memo": "服ごと洗い流していた"
            },
            "listen": {
                "text": "水の音の中で、彼女が小さく息をつく。\n\n「……はぁ」\n\nそれ以外、言葉はない。",
                "truth": 0,
                "aware": 0,
                "memo": "何かが落ちたらしい"
            },
            "observe": {
                "text": "シャワーの音が止む。\n\nしばらくして浴室のドアが開く。\n彼女は制服のまま、濡れた髪を拭いていた。",
                "truth": 2,
                "aware": 0,
                "memo": "水を止めても動かなかった"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 1300
    },
    {
        "id": "important_06_record_news_1",
        "day": 7,
        "time": "19:30",
        "category": "important",
        "pose": "sit",
        "slot": "sofa",
        "intro": "テレビのニュースが流れている。\n\n「昨夜未明、住宅街の路地で女性が襲われる事件がありました。\n　警察は刃物のような物が使われた可能性があるとみて調べています。」\n\n彼女はソファに座り、\nスマホをテレビに向けていた。\n\n画面には録画中の表示が出ている。",
        "actions": {
            "survey": {
                "text": "ニュースでは現場周辺の映像が流れている。\n\n住宅街の細い路地。\n街灯の少ない暗い道だ。",
                "truth": 0,
                "aware": 0,
                "memo": "速報前から構えていた"
            },
            "focus": {
                "text": "画面に現場の地図が表示される。\n\n駅の近くの住宅街。\nどこか見覚えのある場所だった。",
                "truth": 2,
                "aware": 0,
                "memo": "ニュースを録画した"
            },
            "listen": {
                "text": "「へえ」\n\n彼女は小さくつぶやく。\n\n驚いているというより\n確認しているような声だった。",
                "truth": 1,
                "aware": 0,
                "memo": "現場の場所に反応した"
            },
            "observe": {
                "text": "彼女はスマホの録画を止める。\n\n少しだけ画面を操作して\nさっきのニュースを巻き戻す。\n\nそして\n同じ部分をもう一度再生した。",
                "truth": 0,
                "aware": 1,
                "memo": "黒い画面越しに見られた気がした"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "important_07_item_save",
        "day": 9,
        "time": "22:10",
        "category": "important",
        "pose": "idle",
        "slot": "center",
        "intro": "彼女は床に置いていた黒いビニール手袋を手に取っていた。\n\n以前、並べていたものだ。",
        "actions": {
            "survey": {
                "text": "手袋を裏返したり、指先をつまんで\n汚れを確かめるように見ている。",
                "truth": 0,
                "aware": 0,
                "memo": "小さな物を取っておいた"
            },
            "focus": {
                "text": "手袋の指先に\n薄く赤い跡がついている。\n\n乾いているのか、色は少しくすんでいた。",
                "truth": 1,
                "aware": 0,
                "memo": "ボタンをしまっていた"
            },
            "listen": {
                "text": "「……まあ、いいか」\n\n小さくつぶやく。",
                "truth": 0,
                "aware": 1,
                "memo": "置き場所に反応した"
            },
            "observe": {
                "text": "彼女は手袋をたたむ。\n\n机の引き出しを開けて\n奥の方へ押し込むようにしまった。",
                "truth": 2,
                "aware": 0,
                "memo": "同じ袋が複数あった"
            }
        }
    },
    {
        "id": "important_08_rewatch_news",
        "day": 10,
        "time": "20:40",
        "category": "important",
        "pose": "sit",
        "slot": "sofa",
        "intro": "テレビで事件の続報が流れている。\n\n「今週未明、住宅街で女性が襲われた事件で\n　被害者は現在も意識不明の状態です。」\n\n彼女はソファに座り、テレビを見ていた。",
        "actions": {
            "survey": {
                "text": "ニュースでは現場周辺の映像が流れている。\n\n住宅街の細い路地。\n街灯の少ない暗い道だ。",
                "truth": 0,
                "aware": 0,
                "memo": "ニュースを見返していた"
            },
            "focus": {
                "text": "画面の字幕に\n\n「被害者　意識不明」\n\nと表示されている。",
                "truth": 1,
                "aware": 0,
                "memo": "同じニュースが並んでいた"
            },
            "listen": {
                "text": "そのニュースを見ながら、\n彼女は小さく舌打ちをした。",
                "truth": 2,
                "aware": 0,
                "memo": "ニュース音声だけだった"
            },
            "observe": {
                "text": "ニュースが終わっても\n彼女はすぐにテレビを消さない。\n\n画面を見たまま\nしばらく動かなかった。",
                "truth": 0,
                "aware": 1,
                "memo": "反射越しに奥を見ていた"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "important_09_outing_2",
        "day": 12,
        "time": "23:25",
        "category": "important",
        "pose": "phone",
        "slot": "center",
        "intro": "彼女はスマホでニュース記事を読んでいる。\n\n今週、住宅街で起きた\n女性襲撃事件の記事だった。",
        "actions": {
            "survey": {
                "text": "記事には夜の住宅街の写真が載っている。\n\n細い路地。\n街灯の少ない道だ。",
                "truth": 0,
                "aware": 0,
                "memo": "また深夜に出かけた"
            },
            "focus": {
                "text": "記事の途中に\n警察のコメントが載っている。\n\n「犯人は現在も逃走中とみられています」",
                "truth": 0,
                "aware": 1,
                "memo": "画面を隠された"
            },
            "listen": {
                "text": "記事を読み終えると\n彼女は小さく息を吐いた。\n\n「……ちょっと気をつけないとな」\n\n独り言のように言う。",
                "truth": 2,
                "aware": 0,
                "memo": "ニュースの進みを気にしていた"
            },
            "observe": {
                "text": "スマホをポケットにしまう。\n\n少し考えるように立ち止まり、\nそのまま玄関へ向かった。",
                "truth": 1,
                "aware": 0,
                "memo": "手順のように外出した"
            }
        }
    },
    {
        "id": "important_10_shower_2",
        "day": 12,
        "time": "24:10",
        "category": "important",
        "pose": "shower",
        "slot": "shower",
        "intro": "彼女が部屋に戻ってくる。\n\n靴を脱ぐと、\nまたそのまま浴室へ向かった。\n\n制服のままだ。",
        "actions": {
            "survey": {
                "text": "浴室のドアが閉まる。\nすぐにシャワーの音が聞こえてくる。\n\n服を脱ぐ様子はない。",
                "truth": 0,
                "aware": 1,
                "memo": "また同じ流れだった"
            },
            "focus": {
                "text": "排水口に流れる水が\nうっすら赤く見える。\n\nシャワーの水に混ざって\nすぐに色が薄くなっていく。",
                "truth": 1,
                "aware": 0,
                "memo": "手順のように服ごと洗った"
            },
            "listen": {
                "text": "シャワーの音の中で\n彼女が小さく息を吐く。",
                "truth": 0,
                "aware": 0,
                "memo": "水音の中で問いかけた"
            },
            "observe": {
                "text": "彼女は髪ではなく、\n\n制服の袖や手首のあたりを\n何度もこすって洗っていた。",
                "truth": 2,
                "aware": 0,
                "memo": "前回と同じ段取りだった"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 1300
    },
    {
        "id": "important_11_record_news_2",
        "day": 13,
        "time": "19:50",
        "category": "important",
        "pose": "sit",
        "slot": "sofa",
        "intro": "テレビのニュース番組が流れている。\n\n「昨夜未明、市内の路上で\n女性が刃物のようなもので刺され、\n死亡する事件がありました」\n\n「警察は殺人事件として捜査しています」\n\n「また警察は、\n今週○○区の住宅街で発生した\n女性襲撃事件との関連についても\n調べています」",
        "actions": {
            "survey": {
                "text": "ニュース映像には\n昨夜の現場の様子が映っている。\n\n住宅街ではなく、\n人通りの少ない道路だった。",
                "truth": 0,
                "aware": 0,
                "memo": "またニュースを録画した"
            },
            "focus": {
                "text": "現場の映像はすぐに切り替わり、\n規制線の張られた道路が映る。\n\n警察官が周囲を調べている。",
                "truth": 0,
                "aware": 1,
                "memo": "録画がまた増えていた"
            },
            "listen": {
                "text": "アナウンサーの声が続く。\n\n「警察は\n同一人物による犯行の可能性もあるとみて\n調べています」",
                "truth": 1,
                "aware": 0,
                "memo": "また現場に反応した"
            },
            "observe": {
                "text": "彼女はテレビを見ている。\n\n表情はほとんど変わらない。\n\nニュースが終わると、\n静かにテレビを消した。",
                "truth": 2,
                "aware": 0,
                "memo": "わざと見せている気がした"
            }
        },
        "yOffset": 12,
        "xOffset": -6
    },
    {
        "id": "important_12_wall",
        "day": 14,
        "time": "23:30",
        "category": "important",
        "pose": "idle",
        "slot": "center",
        "intro": "夜。\n\n部屋は静かだ。\n\n彼女はベッドの端に座っている。\n\nしばらく何もせず\n床を見ていた。\n\nやがてゆっくり顔を上げる。",
        "actions": {
            "survey": {
                "text": "部屋の中はいつもと変わらない。\n\n机。\nベッド。\n制服のままの彼女。\n\n特に変わった様子はない。",
                "truth": 0,
                "aware": 0,
                "memo": "壁の場所を分かっている目だった"
            },
            "focus": {
                "text": "覗き穴越しに彼女の目を見る。\n\nぼんやりと\n部屋の中を見ているようだった。\n\nだが――\n\n一瞬だけ\nこちらを見た気がした。",
                "truth": 0,
                "aware": 1,
                "memo": "穴の位置に触れた"
            },
            "listen": {
                "text": "部屋は静かだ。\n\n彼女が体を動かす\n小さな衣擦れの音だけが聞こえる。",
                "truth": 1,
                "aware": 0,
                "memo": "見ていたことを言い当てた"
            },
            "observe": {
                "text": "彼女はゆっくり立ち上がる。\n\nそして――\n\nまっすぐ\n壁の方を見た。\n\nしばらく\nそのまま動かない。",
                "truth": 2,
                "aware": 0,
                "memo": "のぞき返すように近づいた"
            }
        }
    }
];

window.RANDOM_EVENT_POOL = [
    {
        "id": "fixed_d1_01_return",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "center",
        "intro": "ドアが開き、彼女はいつもの制服のまま部屋に滑り込んできた。荷物を肩から落とすと、そのまま一度だけ大きく息を吐く。",
        "actions": {
            "survey": {
                "text": "帰ってきたばかりの気配しかない。今日はただ普通の夜に見える。",
                "truth": 0,
                "aware": 0,
                "memo": "帰ってきたばかりの気配しかない。今日"
            },
            "focus": {
                "text": "靴先に少しだけ濡れた跡がある。外は雨上がりだったのかもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "靴先に少しだけ濡れた跡がある。外は雨"
            },
            "listen": {
                "text": "ドアが閉まる音と、短い吐息。独り言はない。",
                "truth": 0,
                "aware": 0,
                "memo": "ドアが閉まる音と、短い吐息。独り言は"
            },
            "observe": {
                "text": "肩の力が抜けるまでの一拍が長い。外の顔をまだ少し引きずっている。",
                "truth": 0,
                "aware": 0,
                "memo": "肩の力が抜けるまでの一拍が長い。外の"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 980,
        "moveDelay": 6000
    },
    {
        "id": "fixed_d1_02_notice",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "sofa",
        "intro": "ソファに腰を下ろすと、彼女はスマホの通知をまとめて流し見した。既読を付ける指だけがやけに速い。",
        "actions": {
            "survey": {
                "text": "いつもの連絡を片づけているだけに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "いつもの連絡を片づけているだけに見え"
            },
            "focus": {
                "text": "いくつかの通知を開かず消している。選び方に少し癖がある。",
                "truth": 0,
                "aware": 1,
                "memo": "いくつかの通知を開かず消している。選"
            },
            "listen": {
                "text": "短い通知音が続いて、すぐ止んだ。返事はほとんど打たない。",
                "truth": 0,
                "aware": 0,
                "memo": "短い通知音が続いて、すぐ止んだ。返事"
            },
            "observe": {
                "text": "見る、消す、止まる。その繰り返しが妙に手慣れている。",
                "truth": 0,
                "aware": 0,
                "memo": "見る、消す、止まる。その繰り返しが妙"
            }
        },
        "xOffset": -10,
        "yOffset": -26
    },
    {
        "id": "fixed_d1_03_bag",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "floor",
        "intro": "コンビニ袋を床に置き、彼女は中身をひとつずつ確かめた。飲み物と小さなお菓子ばかりで、夜の寄り道らしい軽さだった。",
        "actions": {
            "survey": {
                "text": "買ってきた物はどれも普通だ。夜更かしの準備にしか見えない。",
                "truth": 0,
                "aware": 0,
                "memo": "買ってきた物はどれも普通だ。夜更かし"
            },
            "focus": {
                "text": "レシートをすぐ丸めて捨てた。几帳面というより癖っぽい。",
                "truth": 0,
                "aware": 0,
                "memo": "レシートをすぐ丸めて捨てた。几帳面と"
            },
            "listen": {
                "text": "袋の擦れる音とペットボトルの軽い音。静かな部屋によく響く。",
                "truth": 0,
                "aware": 0,
                "memo": "袋の擦れる音とペットボトルの軽い音。"
            },
            "observe": {
                "text": "飲み物を先に端へ寄せてから座り直す。床の使い方に慣れている。",
                "truth": 0,
                "aware": 0,
                "memo": "飲み物を先に端へ寄せてから座り直す。"
            }
        }
    },
    {
        "id": "fixed_d1_04_bed_phone",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "bed",
        "intro": "ベッドに座ったまま、彼女はスマホを顔の近くに持って眺めている。眠る前のだらけた姿勢だ。",
        "actions": {
            "survey": {
                "text": "ベッドでスマホを見ているだけの、よくある夜だ。",
                "truth": 0,
                "aware": 0,
                "memo": "ベッドでスマホを見ているだけの、よく"
            },
            "focus": {
                "text": "画面を近づけすぎている。目が疲れそうなのにやめない。",
                "truth": 0,
                "aware": 0,
                "memo": "画面を近づけすぎている。目が疲れそう"
            },
            "listen": {
                "text": "ときどき鼻で笑う音がして、それきりまた静かになる。",
                "truth": 0,
                "aware": 0,
                "memo": "ときどき鼻で笑う音がして、それきりま"
            },
            "observe": {
                "text": "足先だけがゆっくり揺れている。くつろいでいる証拠みたいな動きだ。",
                "truth": 0,
                "aware": 1,
                "memo": "足先だけがゆっくり揺れている。くつろ"
            }
        },
        "xOffset": 12,
        "yOffset": -8
    },
    {
        "id": "fixed_d1_05_window",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "bed",
        "intro": "カーテンの隙間から外をちらりと見て、彼女はすぐに離れた。確認というより、何となく夜を見ただけに見える。",
        "actions": {
            "survey": {
                "text": "ただ外を見ただけだ。深い意味はまだ感じない。",
                "truth": 0,
                "aware": 0,
                "memo": "ただ外を見ただけだ。深い意味はまだ感"
            },
            "focus": {
                "text": "指先でカーテンを戻す手つきが思ったより丁寧だ。",
                "truth": 0,
                "aware": 0,
                "memo": "指先でカーテンを戻す手つきが思ったよ"
            },
            "listen": {
                "text": "外の音を確かめるほど長くは立ち止まらない。",
                "truth": 0,
                "aware": 0,
                "memo": "外の音を確かめるほど長くは立ち止まら"
            },
            "observe": {
                "text": "見て、離れるまでが早い。習慣というより気まぐれに近い。",
                "truth": 0,
                "aware": 0,
                "memo": "見て、離れるまでが早い。習慣というよ"
            }
        },
        "yOffset": 14
    },
    {
        "id": "fixed_d2_01_tv",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "テレビで音楽番組が流れ始めると、彼女はソファに膝を寄せて座り、そのまま画面に見入った。",
        "actions": {
            "survey": {
                "text": "気楽にテレビを見ている。まだ完全に観察ゲームの夜だ。",
                "truth": 0,
                "aware": 0,
                "memo": "気楽にテレビを見ている。まだ完全に観"
            },
            "focus": {
                "text": "好きな出演者が出たのか、目線が急に定まる瞬間がある。",
                "truth": 0,
                "aware": 1,
                "memo": "好きな出演者が出たのか、目線が急に定"
            },
            "listen": {
                "text": "曲のサビだけ小さく口ずさんだ。",
                "truth": 0,
                "aware": 0,
                "memo": "曲のサビだけ小さく口ずさんだ。"
            },
            "observe": {
                "text": "CMで少しだけ姿勢が崩れる。集中はしていても気は抜けている。",
                "truth": 0,
                "aware": 0,
                "memo": "CMで少しだけ姿勢が崩れる。集中はし"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "fixed_d2_02_snack",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "eat",
        "slot": "sofa",
        "intro": "小さなスナック菓子を開けて、彼女はソファに腰を下ろしたままつまみ始めた。食べ方まで制服のままなのが少し雑で少しかわいい。",
        "actions": {
            "survey": {
                "text": "夜食というより暇つぶしのつまみ方だ。",
                "truth": 0,
                "aware": 0,
                "memo": "夜食というより暇つぶしのつまみ方だ。"
            },
            "focus": {
                "text": "袋を折って音が出にくいように持ち替えた。無意識っぽい。",
                "truth": 0,
                "aware": 0,
                "memo": "袋を折って音が出にくいように持ち替え"
            },
            "listen": {
                "text": "噛む音は小さい。静かな部屋で目立たないようにしているみたいだ。",
                "truth": 0,
                "aware": 0,
                "memo": "噛む音は小さい。静かな部屋で目立たな"
            },
            "observe": {
                "text": "食べてはスマホ、食べてはテレビと視線がよく動く。",
                "truth": 0,
                "aware": 0,
                "memo": "食べてはスマホ、食べてはテレビと視線"
            }
        },
        "xOffset": -8,
        "yOffset": 10
    },
    {
        "id": "fixed_d2_03_floor_phone",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "floor",
        "intro": "床に座って、彼女はスマホを両手で持ったまま長いこと画面を眺めている。返信待ちの時間みたいな落ち着かなさだ。",
        "actions": {
            "survey": {
                "text": "返事待ちか、ただの暇つぶしか。その境目が曖昧な夜だ。",
                "truth": 0,
                "aware": 0,
                "memo": "返事待ちか、ただの暇つぶしか。その境"
            },
            "focus": {
                "text": "送信欄を開いては閉じる。打たない文が多い。",
                "truth": 0,
                "aware": 0,
                "memo": "送信欄を開いては閉じる。打たない文が"
            },
            "listen": {
                "text": "通知は鳴らない。静かな待ち時間だけが伸びる。",
                "truth": 0,
                "aware": 1,
                "memo": "通知は鳴らない。静かな待ち時間だけが"
            },
            "observe": {
                "text": "姿勢を変えても画面から目を離さない。相手より時間を見ている感じがする。",
                "truth": 0,
                "aware": 0,
                "memo": "姿勢を変えても画面から目を離さない。"
            }
        }
    },
    {
        "id": "fixed_d2_04_bed_sleep",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sleep",
        "slot": "bed",
        "intro": "ベッドに横になった彼女は、一度だけ大きくあくびをすると、そのまま本当に寝てしまったみたいだった。",
        "actions": {
            "survey": {
                "text": "寝ているだけだ。何も起こらない時間がむしろ自然だ。",
                "truth": 0,
                "aware": 0,
                "memo": "寝ているだけだ。何も起こらない時間が"
            },
            "focus": {
                "text": "制服のまま寝るには少し窮屈そうなのに、気にしていない。",
                "truth": 0,
                "aware": 0,
                "memo": "制服のまま寝るには少し窮屈そうなのに"
            },
            "listen": {
                "text": "寝息はまだ浅い。完全には眠れていないらしい。",
                "truth": 0,
                "aware": 0,
                "memo": "寝息はまだ浅い。完全には眠れていない"
            },
            "observe": {
                "text": "寝返りは少ない。疲れている夜なのかもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "寝返りは少ない。疲れている夜なのかも"
            }
        }
    },
    {
        "id": "fixed_d3_01_laugh",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "floor",
        "intro": "床に座ったままスマホを見て、彼女は肩を揺らして笑った。画面の向こうにいる誰かの温度だけが部屋に届く。",
        "actions": {
            "survey": {
                "text": "今日は機嫌がいいらしい。覗いていることを忘れそうになる。",
                "truth": 0,
                "aware": 0,
                "memo": "今日は機嫌がいいらしい。覗いているこ"
            },
            "focus": {
                "text": "笑い終わったあと、すぐ無表情に戻るのが少し早い。",
                "truth": 0,
                "aware": 0,
                "memo": "笑い終わったあと、すぐ無表情に戻るの"
            },
            "listen": {
                "text": "声は出さずに笑う。息だけが軽く漏れる。",
                "truth": 0,
                "aware": 0,
                "memo": "声は出さずに笑う。息だけが軽く漏れる"
            },
            "observe": {
                "text": "楽しそうなのに長続きしない。その切り替えが妙にきれいだ。",
                "truth": 0,
                "aware": 1,
                "memo": "楽しそうなのに長続きしない。その切り"
            }
        }
    },
    {
        "id": "fixed_d3_02_mirror",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "sofa",
        "intro": "スマホのインカメラを鏡代わりにして、彼女は前髪を少し整えた。念入りではない、気まぐれの確認だ。",
        "actions": {
            "survey": {
                "text": "可愛いかどうかを確かめているだけに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "可愛いかどうかを確かめているだけに見"
            },
            "focus": {
                "text": "確認するのは顔より目元だ。眠そうな影でも気にしているのかもしれない。",
                "truth": 0,
                "aware": 1,
                "memo": "確認するのは顔より目元だ。眠そうな影"
            },
            "listen": {
                "text": "爪が画面に当たる小さな音が続く。",
                "truth": 0,
                "aware": 0,
                "memo": "爪が画面に当たる小さな音が続く。"
            },
            "observe": {
                "text": "整えて満足するまでが短い。長居しない身支度だ。",
                "truth": 0,
                "aware": 0,
                "memo": "整えて満足するまでが短い。長居しない"
            }
        },
        "xOffset": -10,
        "yOffset": -26
    },
    {
        "id": "fixed_d3_03_shower_foreshadow_1",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "shower",
        "slot": "shower",
        "intro": "制服のままシャワーの前に立つと、彼女は少し迷ったあと、そのまま水を浴び始めた。見間違いかと思うほど自然な動きだった。",
        "actions": {
            "survey": {
                "text": "最初はふざけているのかと思う。変わった癖だと片づけたくなる。",
                "truth": 0,
                "aware": 0,
                "memo": "最初はふざけているのかと思う。変わっ"
            },
            "focus": {
                "text": "布が肌に張りつく輪郭がはっきりして、目を逸らしたくなる。普通ではない。",
                "truth": 0,
                "aware": 0,
                "memo": "制服のままシャワーを浴びた"
            },
            "listen": {
                "text": "水音の下に、小さな吐息が混じる。急いでいるわけではない。",
                "truth": 0,
                "aware": 0,
                "memo": "服のまま水を浴びていた"
            },
            "observe": {
                "text": "止める理由を考えた様子もなく、そのまま続けている。慣れているようにさえ見える。",
                "truth": 0,
                "aware": 0,
                "memo": "止める理由を考えた様子もなく、そのま"
            }
        }
    },
    {
        "id": "fixed_d3_04_bed_scroll",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "bed",
        "intro": "ベッドに座ったまま、彼女はまたスマホを眺めはじめた。さっきの奇妙さが嘘みたいに、いつもの夜に戻っている。",
        "actions": {
            "survey": {
                "text": "さっきのことを忘れさせるくらい、態度は普通だ。",
                "truth": 0,
                "aware": 1,
                "memo": "さっきのことを忘れさせるくらい、態度"
            },
            "focus": {
                "text": "髪の先が少し濡れている。それだけが残っている。",
                "truth": 0,
                "aware": 0,
                "memo": "髪の先が少し濡れている。それだけが残"
            },
            "listen": {
                "text": "布団が擦れる音のほかは静かだ。",
                "truth": 0,
                "aware": 0,
                "memo": "布団が擦れる音のほかは静かだ。"
            },
            "observe": {
                "text": "切り替えが早すぎる。気にしていないのが逆に気になる。",
                "truth": 0,
                "aware": 0,
                "memo": "切り替えが早すぎる。気にしていないの"
            }
        },
        "xOffset": 12,
        "yOffset": -8
    },
    {
        "id": "fixed_d3_05_hum",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "walk",
        "slot": "center",
        "intro": "部屋の中をゆっくり歩きながら、彼女は小さく鼻歌をこぼした。機嫌がいいのか、ただ夜が長いのかは分からない。",
        "actions": {
            "survey": {
                "text": "明るい夜に見える。少なくともこの瞬間は。",
                "truth": 0,
                "aware": 0,
                "memo": "明るい夜に見える。少なくともこの瞬間"
            },
            "focus": {
                "text": "歩幅は短いのに部屋を何度も往復する。",
                "truth": 0,
                "aware": 0,
                "memo": "歩幅は短いのに部屋を何度も往復する。"
            },
            "listen": {
                "text": "はっきりした歌ではなく、気分だけが音になっている。",
                "truth": 0,
                "aware": 0,
                "memo": "はっきりした歌ではなく、気分だけが音"
            },
            "observe": {
                "text": "歩き方に迷いがない。自分の部屋を測るみたいに動く。",
                "truth": 0,
                "aware": 0,
                "memo": "歩き方に迷いがない。自分の部屋を測る"
            }
        },
        "patrolRange": 56,
        "patrolSpeed": 0.75
    },
    {
        "id": "fixed_d4_01_return_quiet",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "center",
        "intro": "その日の帰宅は少し静かだった。彼女はドアを閉めてもすぐには部屋の奥へ進まず、耳を澄ますように一拍だけ止まる。",
        "actions": {
            "survey": {
                "text": "帰宅してすぐ立ち止まった。それだけなら珍しくもない。",
                "truth": 0,
                "aware": 0,
                "memo": "帰宅してすぐ立ち止まった。それだけな"
            },
            "focus": {
                "text": "肩越しに一度だけドアの方を見た。確認癖みたいな動きだ。",
                "truth": 0,
                "aware": 0,
                "memo": "肩越しに一度だけドアの方を見た。確認"
            },
            "listen": {
                "text": "廊下の音を待つみたいに、しばらく何もしない。",
                "truth": 0,
                "aware": 0,
                "memo": "廊下の音を待つみたいに、しばらく何も"
            },
            "observe": {
                "text": "止まる時間が昨日より長い。部屋に入ってもまだ外を引きずっている。",
                "truth": 0,
                "aware": 1,
                "memo": "止まる時間が昨日より長い。部屋に入っ"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 980
    },
    {
        "id": "fixed_d4_02_key_check",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "door",
        "intro": "鍵を掛けたあと、彼女はもう一度ノブに手をかけた。確認は一回で終わらず、二回、三回と増えていく。",
        "actions": {
            "survey": {
                "text": "戸締まりを気にする日なのかもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "戸締まりを気にする日なのかもしれない"
            },
            "focus": {
                "text": "指先の力が強い。確認というより確かめ直しに近い。",
                "truth": 0,
                "aware": 0,
                "memo": "指先の力が強い。確認というより確かめ"
            },
            "listen": {
                "text": "金具が触れ合う乾いた音が短く続く。",
                "truth": 0,
                "aware": 0,
                "memo": "金具が触れ合う乾いた音が短く続く。"
            },
            "observe": {
                "text": "回数を数えているみたいに、同じ動きをきっちり繰り返している。",
                "truth": 0,
                "aware": 0,
                "memo": "鍵確認を何度も繰り返した"
            }
        }
    },
    {
        "id": "fixed_d4_03_doodle",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "メモ用紙の端に丸い顔みたいなものを描いて、彼女は少しだけ笑った。深い意味のない落書きに見える。",
        "actions": {
            "survey": {
                "text": "ぼんやりした時間つぶしだ。",
                "truth": 0,
                "aware": 0,
                "memo": "ぼんやりした時間つぶしだ。"
            },
            "focus": {
                "text": "描いているのは顔ではなく、位置だけ印を付けるような線にも見える。",
                "truth": 0,
                "aware": 0,
                "memo": "描いているのは顔ではなく、位置だけ印"
            },
            "listen": {
                "text": "紙をこする音が細く続く。",
                "truth": 0,
                "aware": 1,
                "memo": "紙をこする音が細く続く。"
            },
            "observe": {
                "text": "描いては見て、すぐ丸める。残す気がない。",
                "truth": 0,
                "aware": 0,
                "memo": "描いては見て、すぐ丸める。残す気がな"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "fixed_d4_04_floor_sit",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "relax",
        "slot": "floor",
        "intro": "床に座ったまま膝を抱え、彼女は何も見ない時間をしばらく続けた。退屈というより、頭の中を片づけている顔だ。",
        "actions": {
            "survey": {
                "text": "静かなだけの時間だ。",
                "truth": 0,
                "aware": 0,
                "memo": "静かなだけの時間だ。"
            },
            "focus": {
                "text": "視線は下がっているのに、意識は別の場所へ行っているみたいだ。",
                "truth": 0,
                "aware": 0,
                "memo": "視線は下がっているのに、意識は別の場"
            },
            "listen": {
                "text": "部屋はしんと静まり返っている。",
                "truth": 0,
                "aware": 0,
                "memo": "部屋はしんと静まり返っている。"
            },
            "observe": {
                "text": "動かない時間が昨日より増えている。",
                "truth": 0,
                "aware": 0,
                "memo": "動かない時間が昨日より増えている。"
            }
        }
    },
    {
        "id": "fixed_d5_01_news_glance",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "テレビのニュースが流れると、彼女は一度だけ顔を上げた。けれど長くは見ず、すぐ別のことを考えるような顔に戻る。",
        "actions": {
            "survey": {
                "text": "ニュースそのものに食いついた感じではない。",
                "truth": 0,
                "aware": 0,
                "memo": "ニュースそのものに食いついた感じでは"
            },
            "focus": {
                "text": "見たのは見出しだけかもしれない。それでも目線は止まった。",
                "truth": 0,
                "aware": 1,
                "memo": "見たのは見出しだけかもしれない。それ"
            },
            "listen": {
                "text": "アナウンサーの声が部屋に落ちるあいだ、彼女は無言だ。",
                "truth": 0,
                "aware": 0,
                "memo": "アナウンサーの声が部屋に落ちるあいだ"
            },
            "observe": {
                "text": "反応は小さいのに、完全な無関心でもない。",
                "truth": 0,
                "aware": 0,
                "memo": "反応は小さいのに、完全な無関心でもな"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "fixed_d5_02_sort_bag",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "floor",
        "intro": "バッグの中をいったん全部出して、彼女はまた几帳面に戻していく。明日の準備にしては、確認の回数が多かった。",
        "actions": {
            "survey": {
                "text": "持ち物整理にしか見えない。",
                "truth": 0,
                "aware": 0,
                "memo": "持ち物整理にしか見えない。"
            },
            "focus": {
                "text": "入れる順番を毎回そろえている。",
                "truth": 0,
                "aware": 0,
                "memo": "入れる順番を毎回そろえている。"
            },
            "listen": {
                "text": "ファスナーの開閉音が何度も続く。",
                "truth": 0,
                "aware": 0,
                "memo": "ファスナーの開閉音が何度も続く。"
            },
            "observe": {
                "text": "必要かどうかより、そこにあるかどうかを見ている手つきだ。",
                "truth": 0,
                "aware": 0,
                "memo": "バッグ整理の確認が多い"
            }
        }
    },
    {
        "id": "fixed_d5_03_black_screen",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "relax",
        "slot": "sofa",
        "intro": "消したテレビの黒い画面に自分を映しながら、彼女は唇にリップを塗った。鏡を使わない雑さが少しだけ妙だった。",
        "actions": {
            "survey": {
                "text": "可愛いことをしているはずなのに、やり方だけ少し雑だ。",
                "truth": 0,
                "aware": 0,
                "memo": "可愛いことをしているはずなのに、やり"
            },
            "focus": {
                "text": "口元より、背後が映り込んでいないかを見ているようにも見える。",
                "truth": 0,
                "aware": 0,
                "memo": "口元より、背後が映り込んでいないかを"
            },
            "listen": {
                "text": "キャップの軽い音だけがして、また静かになる。",
                "truth": 0,
                "aware": 0,
                "memo": "キャップの軽い音だけがして、また静か"
            },
            "observe": {
                "text": "整える時間が短い。確認だけして終える。",
                "truth": 0,
                "aware": 1,
                "memo": "整える時間が短い。確認だけして終える"
            }
        }
    },
    {
        "id": "fixed_d5_04_phone_search",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "bed",
        "intro": "ベッドの端に腰を下ろしたまま、彼女は検索窓を開いては閉じている。言葉を打つ前の迷いだけが長い。",
        "actions": {
            "survey": {
                "text": "何を調べるか決めていないように見える。",
                "truth": 0,
                "aware": 0,
                "memo": "何を調べるか決めていないように見える"
            },
            "focus": {
                "text": "候補の履歴を一度見て、すぐ消した。見られたくない履歴なのかもしれない。",
                "truth": 0,
                "aware": 1,
                "memo": "候補の履歴を一度見て、すぐ消した。見"
            },
            "listen": {
                "text": "キー入力音は少なく、削除音のほうが多い。",
                "truth": 0,
                "aware": 0,
                "memo": "キー入力音は少なく、削除音のほうが多"
            },
            "observe": {
                "text": "考える時間のほうが長い。検索より確認に近い。",
                "truth": 0,
                "aware": 0,
                "memo": "考える時間のほうが長い。検索より確認"
            }
        },
        "xOffset": 12,
        "yOffset": -8
    },
    {
        "id": "fixed_d6_01_return_flat",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "center",
        "intro": "その日の帰宅はひどく平坦だった。彼女はまっすぐ入ってきて、部屋の真ん中でだけ少し速度を落とした。",
        "actions": {
            "survey": {
                "text": "特別なことはしていない。",
                "truth": 0,
                "aware": 0,
                "memo": "特別なことはしていない。"
            },
            "focus": {
                "text": "立ち止まり方が昨日より短く、決めていた動きに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "立ち止まり方が昨日より短く、決めてい"
            },
            "listen": {
                "text": "足音は軽いのに迷いがない。",
                "truth": 0,
                "aware": 1,
                "memo": "足音は軽いのに迷いがない。"
            },
            "observe": {
                "text": "入室から移動までの流れが妙に滑らかだ。",
                "truth": 0,
                "aware": 0,
                "memo": "入室から移動までの流れが妙に滑らかだ"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 980
    },
    {
        "id": "fixed_d6_02_desk_phone",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "floor",
        "intro": "床に置いたスマホをのぞき込み、彼女は短いメッセージを何度か読み返しているようだった。",
        "actions": {
            "survey": {
                "text": "予定確認でもしているのかもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "予定確認でもしているのかもしれない。"
            },
            "focus": {
                "text": "同じ画面を戻らずに見続けている。",
                "truth": 0,
                "aware": 0,
                "memo": "同じ画面を戻らずに見続けている。"
            },
            "listen": {
                "text": "通知音はなく、沈黙だけが続く。",
                "truth": 0,
                "aware": 0,
                "memo": "通知音はなく、沈黙だけが続く。"
            },
            "observe": {
                "text": "読み返すたびに姿勢が少しだけ前のめりになる。",
                "truth": 0,
                "aware": 0,
                "memo": "読み返すたびに姿勢が少しだけ前のめり"
            }
        }
    },
    {
        "id": "fixed_d6_03_blank_pause",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "ソファに浅く座った彼女は、テレビもスマホも付けずにしばらく固まっていた。夜に入る前の空白みたいな時間だった。",
        "actions": {
            "survey": {
                "text": "静かなだけ、と言い切るには張りつめている。",
                "truth": 0,
                "aware": 0,
                "memo": "静かなだけ、と言い切るには張りつめて"
            },
            "focus": {
                "text": "指先だけが落ち着かず、膝の上で何度も動く。",
                "truth": 0,
                "aware": 1,
                "memo": "指先だけが落ち着かず、膝の上で何度も"
            },
            "listen": {
                "text": "部屋の音がほとんどない。息遣いだけが薄く聞こえる。",
                "truth": 0,
                "aware": 0,
                "memo": "静かな待機の時間があった"
            },
            "observe": {
                "text": "何かを始める前の待機みたいに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "何かを始める前の待機みたいに見える。"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "fixed_d6_04_window_listen",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "bed",
        "intro": "カーテンのそばで一度止まり、彼女は外を見たまま動かなかった。景色より音を拾っているような立ち方だ。",
        "actions": {
            "survey": {
                "text": "外を見る時間が今日は少し長い。",
                "truth": 0,
                "aware": 0,
                "memo": "外を見る時間が今日は少し長い。"
            },
            "focus": {
                "text": "視線は下の通りへ落ちている。",
                "truth": 0,
                "aware": 0,
                "memo": "視線は下の通りへ落ちている。"
            },
            "listen": {
                "text": "車の音が遠くを流れるたび、彼女の肩がごく小さく動く。",
                "truth": 0,
                "aware": 0,
                "memo": "車の音が遠くを流れるたび、彼女の肩が"
            },
            "observe": {
                "text": "立ち尽くすというより、外のタイミングを計っているみたいだ。",
                "truth": 0,
                "aware": 1,
                "memo": "外の様子をうかがっていた"
            }
        },
        "yOffset": 14
    },
    {
        "id": "fixed_d7_01_toilet_1",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "toilet",
        "slot": "toilet",
        "intro": "トイレのドアは半開きのままで、彼女はそのまま中へ入っていった。生活の一部がそのまま見えてしまう距離だった。",
        "actions": {
            "survey": {
                "text": "ただトイレに行っただけだ。観察が急に生っぽくなる。",
                "truth": 0,
                "aware": 1,
                "memo": "ただトイレに行っただけだ。観察が急に"
            },
            "focus": {
                "text": "制服の裾を乱さないように気をつけている仕草が見える。",
                "truth": 0,
                "aware": 0,
                "memo": "制服の裾を乱さないように気をつけてい"
            },
            "listen": {
                "text": "水の音と小さなため息。特別なことはない。",
                "truth": 0,
                "aware": 0,
                "memo": "水の音と小さなため息。特別なことはな"
            },
            "observe": {
                "text": "出るまでの時間は普通だ。いつもの習慣に見える。",
                "truth": 0,
                "aware": 0,
                "memo": "出るまでの時間は普通だ。いつもの習慣"
            }
        },
        "yOffset": 12
    },
    {
        "id": "fixed_d7_02_reply_wait",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "floor",
        "intro": "床に座ったまま、彼女はスマホの画面をじっと見つめている。何かを待っている顔だが、感情は読み取りにくい。",
        "actions": {
            "survey": {
                "text": "連絡待ちの夜に見える。",
                "truth": 0,
                "aware": 0,
                "memo": "連絡待ちの夜に見える。"
            },
            "focus": {
                "text": "未送信の文章を残したまま止まっているようにも見える。",
                "truth": 0,
                "aware": 0,
                "memo": "未送信の文章を残したまま止まっている"
            },
            "listen": {
                "text": "通知は来ない。静けさだけが伸びる。",
                "truth": 0,
                "aware": 1,
                "memo": "通知は来ない。静けさだけが伸びる。"
            },
            "observe": {
                "text": "待ち方に落ち着きがないのに、体は動かない。",
                "truth": 0,
                "aware": 0,
                "memo": "待ち方に落ち着きがないのに、体は動か"
            }
        }
    },
    {
        "id": "fixed_d7_03_knee_hug",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "ソファの上で膝を抱え、彼女はテレビも付けずに座っていた。機嫌が悪いというより、夜が少し重いだけみたいだ。",
        "actions": {
            "survey": {
                "text": "沈んでいるようで、泣いているわけでもない。",
                "truth": 0,
                "aware": 0,
                "memo": "沈んでいるようで、泣いているわけでも"
            },
            "focus": {
                "text": "視線の先は何もない壁だ。",
                "truth": 0,
                "aware": 1,
                "memo": "視線の先は何もない壁だ。"
            },
            "listen": {
                "text": "言葉はない。布が擦れる小さな音だけ。",
                "truth": 0,
                "aware": 0,
                "memo": "言葉はない。布が擦れる小さな音だけ。"
            },
            "observe": {
                "text": "じっとしているのに、足先だけがときどき揺れる。",
                "truth": 0,
                "aware": 0,
                "memo": "じっとしているのに、足先だけがときど"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "fixed_d7_04_stretch",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "stretch",
        "slot": "center",
        "intro": "立ち上がると、彼女は背を反らすように大きく伸びをした。長く座りすぎた体をほどいているらしい。",
        "actions": {
            "survey": {
                "text": "ただの伸びだ。少しだけ人間らしく安心する。",
                "truth": 0,
                "aware": 0,
                "memo": "ただの伸びだ。少しだけ人間らしく安心"
            },
            "focus": {
                "text": "伸びたあとに首だけを左右へ振る。こわばりを確かめているみたいだ。",
                "truth": 0,
                "aware": 0,
                "memo": "伸びたあとに首だけを左右へ振る。こわ"
            },
            "listen": {
                "text": "関節が鳴るかどうかを待つみたいな静けさ。",
                "truth": 0,
                "aware": 0,
                "memo": "関節が鳴るかどうかを待つみたいな静け"
            },
            "observe": {
                "text": "一度の伸びで終わらず、同じ角度を二回なぞる。",
                "truth": 0,
                "aware": 0,
                "memo": "一度の伸びで終わらず、同じ角度を二回"
            }
        }
    },
    {
        "id": "fixed_d8_01_return_soft",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "center",
        "intro": "帰ってきた彼女は、今日はすぐソファのほうへ向かった。靴も脱ぎ方も雑で、少しだけ疲れて見える。",
        "actions": {
            "survey": {
                "text": "いつもより疲れている夜らしい。",
                "truth": 0,
                "aware": 0,
                "memo": "いつもより疲れている夜らしい。"
            },
            "focus": {
                "text": "バッグを置く位置が少しずれている。気にしない程度の乱れだ。",
                "truth": 0,
                "aware": 0,
                "memo": "バッグを置く位置が少しずれている。気"
            },
            "listen": {
                "text": "ため息が一つ落ちた。",
                "truth": 0,
                "aware": 0,
                "memo": "ため息が一つ落ちた。"
            },
            "observe": {
                "text": "一直線に座る場所へ向かう。寄り道がない。",
                "truth": 0,
                "aware": 1,
                "memo": "一直線に座る場所へ向かう。寄り道がな"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 980
    },
    {
        "id": "fixed_d8_02_tv_idol",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "テレビの向こうで音楽番組が始まり、彼女はそのまま見入った。明るい画面だけが部屋をきれいに照らす。",
        "actions": {
            "survey": {
                "text": "前半の観察ゲームっぽさがまだ残っている。",
                "truth": 0,
                "aware": 0,
                "memo": "前半の観察ゲームっぽさがまだ残ってい"
            },
            "focus": {
                "text": "好きな場面だけ少し前のめりになる。",
                "truth": 0,
                "aware": 1,
                "memo": "好きな場面だけ少し前のめりになる。"
            },
            "listen": {
                "text": "サビのところだけ口の中でなぞるように動く。",
                "truth": 0,
                "aware": 1,
                "memo": "サビのところだけ口の中でなぞるように"
            },
            "observe": {
                "text": "楽しんでいるのに、笑顔は長く続かない。",
                "truth": 0,
                "aware": 0,
                "memo": "楽しんでいるのに、笑顔は長く続かない"
            }
        },
        "yOffset": 12,
        "xOffset": -6
    },
    {
        "id": "fixed_d8_03_bed_sleep2",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sleep",
        "slot": "bed",
        "intro": "ベッドに倒れ込むように横になると、彼女は今日はかなり早く目を閉じた。スマホも途中で放り出したままだ。",
        "actions": {
            "survey": {
                "text": "眠ってしまっただけだ。何もない夜が続く。",
                "truth": 0,
                "aware": 1,
                "memo": "眠ってしまっただけだ。何もない夜が続"
            },
            "focus": {
                "text": "画面は点いたままなのに気にしていない。",
                "truth": 0,
                "aware": 0,
                "memo": "画面は点いたままなのに気にしていない"
            },
            "listen": {
                "text": "寝息に混じって、短い息の乱れがある。",
                "truth": 0,
                "aware": 0,
                "memo": "寝息に混じって、短い息の乱れがある。"
            },
            "observe": {
                "text": "寝返りは少し多い。浅い眠りに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "寝返りは少し多い。浅い眠りに見える。"
            }
        }
    },
    {
        "id": "fixed_d8_04_brush_hair",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "sofa",
        "intro": "髪を片側に流して、彼女は指でゆっくり梳いた。眠る前の癖みたいな穏やかな動きだ。",
        "actions": {
            "survey": {
                "text": "身支度というほど大げさではない。",
                "truth": 0,
                "aware": 0,
                "memo": "身支度というほど大げさではない。"
            },
            "focus": {
                "text": "整える場所が毛先より首元に近い。",
                "truth": 0,
                "aware": 0,
                "memo": "整える場所が毛先より首元に近い。"
            },
            "listen": {
                "text": "髪が衣擦れする音が小さく続く。",
                "truth": 0,
                "aware": 0,
                "memo": "髪が衣擦れする音が小さく続く。"
            },
            "observe": {
                "text": "同じ場所を二度、三度となぞる。考え事の癖みたいだ。",
                "truth": 0,
                "aware": 1,
                "memo": "同じ場所を二度、三度となぞる。考え事"
            }
        }
    },
    {
        "id": "fixed_d8_05_midnight_snack",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "eat",
        "slot": "sofa",
        "intro": "小さな菓子を一つだけ食べて、彼女は袋をすぐ閉じた。食欲より手持ち無沙汰のほうが近い。",
        "actions": {
            "survey": {
                "text": "少しだけ何か食べたかっただけに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "少しだけ何か食べたかっただけに見える"
            },
            "focus": {
                "text": "量を決めているみたいに、きっちり一度でやめる。",
                "truth": 0,
                "aware": 1,
                "memo": "量を決めているみたいに、きっちり一度"
            },
            "listen": {
                "text": "袋を閉じる音がやけに丁寧だ。",
                "truth": 0,
                "aware": 0,
                "memo": "袋を閉じる音がやけに丁寧だ。"
            },
            "observe": {
                "text": "つまんで終えるまでが早い。目的が食事じゃない。",
                "truth": 0,
                "aware": 0,
                "memo": "つまんで終えるまでが早い。目的が食事"
            }
        },
        "xOffset": -8,
        "yOffset": 10
    },
    {
        "id": "fixed_d9_01_shower_foreshadow_2",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "shower",
        "slot": "shower",
        "intro": "また制服のままシャワーの前に立ち、彼女は今度は迷いもなく水を出した。見慣れたくない光景が、二度目で形を持つ。",
        "actions": {
            "survey": {
                "text": "前にも見たはずなのに、今回は冗談に見えない。",
                "truth": 0,
                "aware": 0,
                "memo": "また服のままシャワーを浴びた"
            },
            "focus": {
                "text": "濡れた布を気にする様子がまるでない。やっぱりおかしい。",
                "truth": 0,
                "aware": 0,
                "memo": "二度目の服のままシャワー"
            },
            "listen": {
                "text": "水音の向こうで、短く数を数えるみたいな口の動きがあった。",
                "truth": 0,
                "aware": 1,
                "memo": "服のまま水を浴びる癖がある"
            },
            "observe": {
                "text": "動きにためらいがない。慣れている人の順序だ。",
                "truth": 0,
                "aware": 0,
                "memo": "服のままシャワーに慣れている"
            }
        }
    },
    {
        "id": "fixed_d9_02_map_rewatch",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "sofa",
        "intro": "地図アプリを開いたまま、彼女は画面を動かさない。場所を探すのではなく、もう知っている場所を見直しているようだった。",
        "actions": {
            "survey": {
                "text": "地図を見ている。それだけではある。",
                "truth": 0,
                "aware": 0,
                "memo": "地図を見ている。それだけではある。"
            },
            "focus": {
                "text": "拡大している範囲が狭い。同じ地点を確認している。",
                "truth": 0,
                "aware": 0,
                "memo": "同じ場所を見直していた"
            },
            "listen": {
                "text": "何も言わないが、指先は画面の端で一度だけ止まる。",
                "truth": 0,
                "aware": 0,
                "memo": "何も言わないが、指先は画面の端で一度"
            },
            "observe": {
                "text": "見ている時間が長いわりに操作が少ない。再確認の仕草だ。",
                "truth": 0,
                "aware": 0,
                "memo": "地図を再確認していた"
            }
        },
        "xOffset": -10,
        "yOffset": -26
    },
    {
        "id": "fixed_d9_03_bag_check",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "floor",
        "intro": "バッグの中を確かめる手つきが、今日は前より固かった。必要な物を探すより、入っていることの確認に近い。",
        "actions": {
            "survey": {
                "text": "持ち物確認が続いている。",
                "truth": 0,
                "aware": 0,
                "memo": "持ち物確認が続いている。"
            },
            "focus": {
                "text": "手が止まるのはいつも同じ位置だ。",
                "truth": 0,
                "aware": 1,
                "memo": "手が止まるのはいつも同じ位置だ。"
            },
            "listen": {
                "text": "ファスナーを閉めてもすぐ開け直す。",
                "truth": 0,
                "aware": 0,
                "memo": "ファスナーを閉めてもすぐ開け直す。"
            },
            "observe": {
                "text": "確認が終わっても安心していないように見える。",
                "truth": 0,
                "aware": 1,
                "memo": "バッグ確認が執拗だった"
            }
        }
    },
    {
        "id": "fixed_d9_04_sofa_silent",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "ソファに浅く座ったまま、彼女はしばらく何も付けなかった。明るい部屋なのに、そこだけ温度が低い気がした。",
        "actions": {
            "survey": {
                "text": "休んでいるだけにも見える。",
                "truth": 0,
                "aware": 1,
                "memo": "休んでいるだけにも見える。"
            },
            "focus": {
                "text": "視線はテレビではなく、その手前で止まっている。",
                "truth": 0,
                "aware": 0,
                "memo": "視線はテレビではなく、その手前で止ま"
            },
            "listen": {
                "text": "音のない時間が長い。",
                "truth": 0,
                "aware": 0,
                "memo": "音のない時間が長い。"
            },
            "observe": {
                "text": "静止しているようで、呼吸だけが少し速い。",
                "truth": 0,
                "aware": 0,
                "memo": "静止しているようで、呼吸だけが少し速"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "fixed_d10_01_toilet_2",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "toilet",
        "slot": "toilet",
        "intro": "トイレに入ったあと、彼女は思ったより長く出てこなかった。見える位置に立ったまま、鏡の前で何かを確かめているようだった。",
        "actions": {
            "survey": {
                "text": "ただ長いだけかもしれない。けれど一度目とは少し違う。",
                "truth": 0,
                "aware": 0,
                "memo": "ただ長いだけかもしれない。けれど一度"
            },
            "focus": {
                "text": "顔よりも手元を見ている時間が長い。",
                "truth": 0,
                "aware": 0,
                "memo": "トイレで手元を確認していた"
            },
            "listen": {
                "text": "水を流したあとも、すぐには音が途切れない。",
                "truth": 0,
                "aware": 1,
                "memo": "水音のあとも中にいた"
            },
            "observe": {
                "text": "出る前に一度だけぴたりと動きが止まる。その間が妙に気になる。",
                "truth": 0,
                "aware": 0,
                "memo": "トイレで動きが止まった"
            }
        },
        "yOffset": 12
    },
    {
        "id": "fixed_d10_02_news_scroll",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "sofa",
        "intro": "ニュースアプリを開いて、彼女は地方欄だけを流し見している。大きな話題にはほとんど目を向けない。",
        "actions": {
            "survey": {
                "text": "ニュースを見ている。もうそれ自体が気になる。",
                "truth": 0,
                "aware": 0,
                "memo": "ニュースを見ている。もうそれ自体が気"
            },
            "focus": {
                "text": "見ているのは見出しより場所と時刻だ。",
                "truth": 0,
                "aware": 1,
                "memo": "地方ニュースだけを見ていた"
            },
            "listen": {
                "text": "スクロールの音もないくらい、指がゆっくり動く。",
                "truth": 0,
                "aware": 0,
                "memo": "スクロールの音もないくらい、指がゆっ"
            },
            "observe": {
                "text": "興味がある記事とない記事の差が極端すぎる。",
                "truth": 0,
                "aware": 0,
                "memo": "ニュースの見方が偏っていた"
            }
        },
        "xOffset": -10,
        "yOffset": -26
    },
    {
        "id": "fixed_d10_03_bed_phone",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "bed",
        "intro": "ベッドに腰を下ろしたまま、彼女はスマホを見ている。内容よりも、画面を閉じるタイミングを迷っているように見えた。",
        "actions": {
            "survey": {
                "text": "いつものスマホ時間だ。",
                "truth": 0,
                "aware": 0,
                "memo": "いつものスマホ時間だ。"
            },
            "focus": {
                "text": "閉じかけてまた開く。その繰り返しが多い。",
                "truth": 0,
                "aware": 0,
                "memo": "閉じかけてまた開く。その繰り返しが多"
            },
            "listen": {
                "text": "通知はなく、部屋も静かだ。",
                "truth": 0,
                "aware": 0,
                "memo": "通知はなく、部屋も静かだ。"
            },
            "observe": {
                "text": "終わらせたいのに終われない動きだ。",
                "truth": 0,
                "aware": 1,
                "memo": "終わらせたいのに終われない動きだ。"
            }
        },
        "xOffset": 12,
        "yOffset": -8
    },
    {
        "id": "fixed_d10_04_window",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "bed",
        "intro": "カーテンの隙間に立ち、彼女は外を一度だけ見た。今日のそれは、癖というより確認に近かった。",
        "actions": {
            "survey": {
                "text": "外の様子を見ているだけに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "外の様子を見ているだけに見える。"
            },
            "focus": {
                "text": "視線は通りの奥ではなく手前に落ちている。",
                "truth": 0,
                "aware": 0,
                "memo": "視線は通りの奥ではなく手前に落ちてい"
            },
            "listen": {
                "text": "遠くの車の音にだけ反応している。",
                "truth": 0,
                "aware": 1,
                "memo": "遠くの車の音にだけ反応している。"
            },
            "observe": {
                "text": "見る角度がいつも同じだ。",
                "truth": 0,
                "aware": 0,
                "memo": "外を見る角度が毎回同じ"
            }
        },
        "yOffset": 14
    },
    {
        "id": "fixed_d11_01_return_late",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "center",
        "intro": "その夜の帰宅は遅く、彼女はドアの内側で少しだけ肩を落とした。制服のままなのに、どこか別の匂いを持ち帰った気がした。",
        "actions": {
            "survey": {
                "text": "遅く帰ってきただけかもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "遅く帰ってきただけかもしれない。"
            },
            "focus": {
                "text": "袖口を無意識に指でなぞっている。",
                "truth": 0,
                "aware": 1,
                "memo": "袖口を無意識に指でなぞっている。"
            },
            "listen": {
                "text": "息が少し荒い。歩いて帰ってきた直後みたいだ。",
                "truth": 0,
                "aware": 0,
                "memo": "息が少し荒い。歩いて帰ってきた直後み"
            },
            "observe": {
                "text": "部屋に入っても外の緊張が抜けきっていない。",
                "truth": 0,
                "aware": 1,
                "memo": "部屋に入っても外の緊張が抜けきってい"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 980
    },
    {
        "id": "fixed_d11_02_tv_variety",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "バラエティ番組を流しながら、彼女はソファの背に深く沈み込んだ。笑うでもなく、ただ画面を消さない。",
        "actions": {
            "survey": {
                "text": "画面を付けているのは、静けさを避けるためかもしれない。",
                "truth": 0,
                "aware": 1,
                "memo": "画面を付けているのは、静けさを避ける"
            },
            "focus": {
                "text": "内容は見ていないのに、チャンネルを変えない。",
                "truth": 0,
                "aware": 0,
                "memo": "内容は見ていないのに、チャンネルを変"
            },
            "listen": {
                "text": "テレビの笑い声だけが部屋で浮く。",
                "truth": 0,
                "aware": 0,
                "memo": "テレビの笑い声だけが部屋で浮く。"
            },
            "observe": {
                "text": "目線は画面にあるのに、意識は別へ行っている。",
                "truth": 0,
                "aware": 0,
                "memo": "目線は画面にあるのに、意識は別へ行っ"
            }
        },
        "yOffset": 12,
        "xOffset": -6
    },
    {
        "id": "fixed_d11_03_floor_lounge",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sleep",
        "slot": "floor",
        "intro": "床に寝転んだまま、彼女はぼんやりと天井を見た。だらしないというより、どこにも力が入っていない姿勢だ。",
        "actions": {
            "survey": {
                "text": "疲れている夜に見える。",
                "truth": 0,
                "aware": 0,
                "memo": "疲れている夜に見える。"
            },
            "focus": {
                "text": "制服のまま床に長く座るのを気にしていない。",
                "truth": 0,
                "aware": 1,
                "memo": "制服のまま床に長く座るのを気にしてい"
            },
            "listen": {
                "text": "小さく息を吐く音だけが続く。",
                "truth": 0,
                "aware": 1,
                "memo": "小さく息を吐く音だけが続く。"
            },
            "observe": {
                "text": "立ち上がる気配がなかなか来ない。",
                "truth": 0,
                "aware": 0,
                "memo": "立ち上がる気配がなかなか来ない。"
            }
        },
        "xOffset": 108,
        "yOffset": 112,
        "moveYOffset": 0
    },
    {
        "id": "fixed_d11_04_photo_sort",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "bed",
        "intro": "ベッドに座ったまま、彼女はアルバムを開いて写真を一枚ずつ選んでは消していく。残すものより消すもののほうが多かった。",
        "actions": {
            "survey": {
                "text": "写真整理かもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "写真整理かもしれない。"
            },
            "focus": {
                "text": "残す基準が人物ではなく背景寄りに見える。",
                "truth": 0,
                "aware": 0,
                "memo": "写真を背景基準で見ていた"
            },
            "listen": {
                "text": "スクロール音と削除音が交互に続く。",
                "truth": 0,
                "aware": 0,
                "memo": "スクロール音と削除音が交互に続く。"
            },
            "observe": {
                "text": "消す前に一瞬だけ長く止まる写真がある。",
                "truth": 0,
                "aware": 1,
                "memo": "消す前に長く止まる写真があった"
            }
        },
        "xOffset": 12,
        "yOffset": -8
    },
    {
        "id": "fixed_d11_05_center_pause",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "troubled",
        "slot": "center",
        "intro": "部屋の真ん中まで来たところで、彼女は急に止まった。その位置がこちらに少し近く感じて、理由もなく息を潜める。",
        "actions": {
            "survey": {
                "text": "ただ止まっただけなのに、距離感が嫌に近い。",
                "truth": 0,
                "aware": 0,
                "memo": "ただ止まっただけなのに、距離感が嫌に"
            },
            "focus": {
                "text": "顔は上がっていない。なのに近い。",
                "truth": 0,
                "aware": 1,
                "memo": "顔は上がっていない。なのに近い。"
            },
            "listen": {
                "text": "何も聞いていないはずの姿勢で、じっとしている。",
                "truth": 0,
                "aware": 0,
                "memo": "何も聞いていないはずの姿勢で、じっと"
            },
            "observe": {
                "text": "止まる場所が少しずつこちら寄りになっている。",
                "truth": 0,
                "aware": 0,
                "memo": "部屋の中央でこちら寄りに止まった"
            }
        }
    },
    {
        "id": "fixed_d12_01_floor_sleep",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sleep",
        "slot": "floor",
        "intro": "床にそのまま横になり、彼女は制服の膝を気にすることもなく目を閉じた。休むというより、いったん落ちるみたいな眠り方だった。",
        "actions": {
            "survey": {
                "text": "床で寝るほど疲れているのかもしれない。",
                "truth": 0,
                "aware": 1,
                "memo": "床で寝るほど疲れているのかもしれない"
            },
            "focus": {
                "text": "姿勢を整えないまま寝に入る。雑というより切迫している。",
                "truth": 0,
                "aware": 0,
                "memo": "床にそのまま倒れ込むように寝た"
            },
            "listen": {
                "text": "寝息は浅く、時々途切れる。",
                "truth": 0,
                "aware": 1,
                "memo": "寝息は浅く、時々途切れる。"
            },
            "observe": {
                "text": "眠るというより気絶に近い入り方だ。",
                "truth": 0,
                "aware": 0,
                "memo": "床寝が不自然だった"
            }
        },
        "xOffset": 108,
        "yOffset": 112
    },
    {
        "id": "fixed_d12_02_coffee",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "relax",
        "slot": "floor",
        "intro": "マグカップを両手で包んで、彼女はひと口だけ飲んだ。温かさを確かめるためだけの一口に見えた。",
        "actions": {
            "survey": {
                "text": "落ち着こうとしているだけにも見える。",
                "truth": 0,
                "aware": 0,
                "memo": "落ち着こうとしているだけにも見える。"
            },
            "focus": {
                "text": "口を付けたあと、しばらく飲まない。",
                "truth": 0,
                "aware": 0,
                "memo": "口を付けたあと、しばらく飲まない。"
            },
            "listen": {
                "text": "カップを置く音が慎重すぎる。",
                "truth": 0,
                "aware": 0,
                "memo": "カップを置く音が慎重すぎる。"
            },
            "observe": {
                "text": "飲むより持っている時間のほうが長い。",
                "truth": 0,
                "aware": 1,
                "memo": "飲むより持っている時間のほうが長い。"
            }
        }
    },
    {
        "id": "fixed_d12_03_empty_tv",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "sit",
        "slot": "sofa",
        "intro": "消したテレビの黒い画面を、彼女はしばらく見ている。何も映っていないはずなのに、見終えるまで時間がかかった。",
        "actions": {
            "survey": {
                "text": "何となく眺めているだけ、では済まない長さだ。",
                "truth": 0,
                "aware": 0,
                "memo": "何となく眺めているだけ、では済まない"
            },
            "focus": {
                "text": "黒い画面に映る部屋の反射を見ているようにも思える。",
                "truth": 0,
                "aware": 1,
                "memo": "黒い画面の反射を見ていた"
            },
            "listen": {
                "text": "音のないテレビの前で、彼女だけが止まっている。",
                "truth": 0,
                "aware": 0,
                "memo": "音のないテレビの前で、彼女だけが止ま"
            },
            "observe": {
                "text": "自分の背後まで確かめるような視線運びだ。",
                "truth": 0,
                "aware": 1,
                "memo": "背後を確かめるように見た"
            }
        },
        "xOffset": -6,
        "yOffset": 12
    },
    {
        "id": "fixed_d12_04_bag_quiet",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "floor",
        "intro": "バッグを足元に置いて、彼女はファスナーを閉じたまましばらく手を乗せていた。持っていく物は、もう決まっているみたいだった。",
        "actions": {
            "survey": {
                "text": "準備が済んでいる夜の静けさがある。",
                "truth": 0,
                "aware": 0,
                "memo": "準備が済んでいる夜の静けさがある。"
            },
            "focus": {
                "text": "開けて確認しない。その自信が逆に気になる。",
                "truth": 0,
                "aware": 0,
                "memo": "開けて確認しない。その自信が逆に気に"
            },
            "listen": {
                "text": "何も音を立てないまま、手だけが動かない。",
                "truth": 0,
                "aware": 1,
                "memo": "何も音を立てないまま、手だけが動かな"
            },
            "observe": {
                "text": "迷いがない。もう順番が決まっている動きだ。",
                "truth": 0,
                "aware": 0,
                "memo": "バッグの準備が済んでいた"
            }
        }
    },
    {
        "id": "fixed_d13_01_return_slow",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "center",
        "intro": "帰ってきた彼女は、いつもよりゆっくりドアを閉めた。音を消すためというより、閉まる感触を確かめるみたいだった。",
        "actions": {
            "survey": {
                "text": "静かな帰宅だ。",
                "truth": 0,
                "aware": 1,
                "memo": "静かな帰宅だ。"
            },
            "focus": {
                "text": "ノブから手を離すのが遅い。",
                "truth": 0,
                "aware": 0,
                "memo": "ノブから手を離すのが遅い。"
            },
            "listen": {
                "text": "金具が噛み合う音を、最後まで聞いている。",
                "truth": 0,
                "aware": 0,
                "memo": "金具が噛み合う音を、最後まで聞いてい"
            },
            "observe": {
                "text": "閉めたあとに振り返らない。次の行動が決まっている。",
                "truth": 0,
                "aware": 0,
                "memo": "閉めたあとに振り返らない。次の行動が"
            }
        },
        "entryFromDoor": true,
        "moveDuration": 980
    },
    {
        "id": "fixed_d13_02_room_scan",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "center",
        "intro": "部屋の中央に立ち、彼女はいつもよりゆっくり視線を巡らせた。忘れ物を探すには、見方が広すぎる。",
        "actions": {
            "survey": {
                "text": "部屋を見回しただけかもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "部屋を見回しただけかもしれない。"
            },
            "focus": {
                "text": "見る順番が一定だ。壁、床、ドア、そしてまた壁。",
                "truth": 0,
                "aware": 1,
                "memo": "見る順番が一定だ。壁、床、ドア、そし"
            },
            "listen": {
                "text": "無言のまま、呼吸だけが少し浅い。",
                "truth": 0,
                "aware": 1,
                "memo": "無言のまま、呼吸だけが少し浅い。"
            },
            "observe": {
                "text": "確認している。何をとは言えないが、探しているより確認に近い。",
                "truth": 0,
                "aware": 0,
                "memo": "部屋全体を確認していた"
            }
        }
    },
    {
        "id": "fixed_d13_03_window_stop",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "idle",
        "slot": "bed",
        "intro": "カーテンのそばで止まり、彼女は外ではなく窓ガラスの暗い反射を見ているようだった。向こうより、こちら側に近い視線だ。",
        "actions": {
            "survey": {
                "text": "外を見ているのではない気がする。",
                "truth": 0,
                "aware": 0,
                "memo": "外を見ているのではない気がする。"
            },
            "focus": {
                "text": "反射の角度なら、部屋の内側も少し映る。",
                "truth": 0,
                "aware": 0,
                "memo": "窓の反射を見ていた"
            },
            "listen": {
                "text": "音は聞いていない。見ているだけだ。",
                "truth": 0,
                "aware": 0,
                "memo": "音は聞いていない。見ているだけだ。"
            },
            "observe": {
                "text": "見る対象が景色ではなくなっている。",
                "truth": 0,
                "aware": 1,
                "memo": "景色ではなく室内側を見ていた"
            }
        },
        "yOffset": 14
    },
    {
        "id": "fixed_d13_04_phone_hold",
        "day": 1,
        "time": "00:00",
        "category": "normal",
        "pose": "phone",
        "slot": "sofa",
        "intro": "スマホを持ったまま、彼女は何も操作しなかった。画面を開くためではなく、時間を待つために持っているように見える。",
        "actions": {
            "survey": {
                "text": "連絡を待っているのかもしれない。",
                "truth": 0,
                "aware": 0,
                "memo": "連絡を待っているのかもしれない。"
            },
            "focus": {
                "text": "画面は暗いままだ。",
                "truth": 0,
                "aware": 1,
                "memo": "画面は暗いままだ。"
            },
            "listen": {
                "text": "通知も音もない。",
                "truth": 0,
                "aware": 0,
                "memo": "通知も音もない。"
            },
            "observe": {
                "text": "待つための姿勢だ。終わりが近い気配だけがある。",
                "truth": 0,
                "aware": 1,
                "memo": "何かの時間を待っていた"
            }
        },
        "xOffset": -10,
        "yOffset": -26
    }
];
