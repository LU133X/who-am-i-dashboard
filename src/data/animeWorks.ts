import { WorkData } from '../engine/WhoAmIEngine';

export const animeWorks: WorkData[] = [
  {
    "workId": "attack_on_titan",
    "title": "Attack on Titan",
    "category": "anime",
    "icon": "🗡️",
    "traitWeights": {
      "leadership": 1.2,
      "impulsiveness": 1.5,
      "intelligence": 1.0,
      "empathy": 0.9,
      "discipline": 1.1,
      "loyalty": 1.3,
      "ambition": 1.4
    },
    "characters": [
      {
        "name": "Eren Yeager",
        "archetype": "rebel",
        "description": "شخص متمرد تحركه الحرية قبل كل شيء. مستعد لتدمير العالم إن لزم الأمر لتحقيق هدفه.",
        "traits": { "leadership": 7, "impulsiveness": 10, "intelligence": 6, "empathy": 4, "discipline": 3, "loyalty": 9, "ambition": 10 }
      },
      {
        "name": "Levi Ackerman",
        "archetype": "leader",
        "description": "قاتل بارد ودقيق. لا يضيع حركة واحدة. يقود بالفعل لا بالكلام.",
        "traits": { "leadership": 8, "impulsiveness": 2, "intelligence": 9, "empathy": 3, "discipline": 10, "loyalty": 8, "ambition": 5 }
      },
      {
        "name": "Armin Arlert",
        "archetype": "thinker",
        "description": "عقل استراتيجي يرى ما لا يراه الآخرون. قوته في التفكير لا في القوة الجسدية.",
        "traits": { "leadership": 6, "impulsiveness": 2, "intelligence": 10, "empathy": 9, "discipline": 6, "loyalty": 9, "ambition": 7 }
      },
      {
        "name": "Mikasa Ackerman",
        "archetype": "protector",
        "description": "هادئة وقاتلة. تحمي من تحب بلا تردد، حتى لو كان ذلك على حساب العالم.",
        "traits": { "leadership": 5, "impulsiveness": 4, "intelligence": 7, "empathy": 6, "discipline": 9, "loyalty": 10, "ambition": 4 }
      },
      {
        "name": "Erwin Smith",
        "archetype": "leader",
        "description": "قائد ملهم يضحي بالجميع لتحقيق الحقيقة. قراراته قاسية لكنها ضرورية.",
        "traits": { "leadership": 10, "impulsiveness": 4, "intelligence": 9, "empathy": 3, "discipline": 8, "loyalty": 7, "ambition": 9 }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "إذا واجهت عدواً هائلاً لا يمكن التغلب عليه بسهولة، ماذا ستفعل؟",
        "weight": 1,
        "options": [
          { "text": "أهجم بكل قوتي للقضاء عليه", "traits": { "impulsiveness": 3, "ambition": 2 } },
          { "text": "أضع خطة استراتيجية قبل التحرك", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أركز على حماية زملائي وتأمين انسحابهم", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "أقود فرقتي لتنفيذ هجوم منسق", "traits": { "leadership": 3, "intelligence": 1 } }
        ]
      },
      {
        "id": 2,
        "text": "ما هو الدافع الأكبر الذي يجعلك تستمر في القتال؟",
        "weight": 1,
        "options": [
          { "text": "تحقيق الحرية مهما كان الثمن", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "حماية الأشخاص الذين أحبهم", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "الوصول إلى الحقيقة المخفية", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "ضمان بقاء البشرية", "traits": { "leadership": 3, "ambition": 1 } }
        ]
      },
      {
        "id": 3,
        "text": "كيف تتعامل مع الخيانة من شخص كنت تثق به؟",
        "weight": 1,
        "options": [
          { "text": "أقضي عليه بلا رحمة", "traits": { "impulsiveness": 3, "discipline": 2 } },
          { "text": "أحاول فهم دوافعه والأسباب التي دفعته لذلك", "traits": { "empathy": 3, "intelligence": 1 } },
          { "text": "أتخذ الإجراء اللازم لحماية البقية", "traits": { "leadership": 3, "ambition": 1 } },
          { "text": "أشعر بألم عميق لكنني أستمر في طريقي", "traits": { "loyalty": 2, "empathy": 2 } }
        ]
      },
      {
        "id": 4,
        "text": "عند اتخاذ قرار مصيري، على ماذا تعتمد؟",
        "weight": 1,
        "options": [
          { "text": "المنطق والحقائق الملموسة", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "حدسي ومشاعري الصادقة", "traits": { "impulsiveness": 3, "empathy": 1 } },
          { "text": "مصلحة الجماعة وبقاؤها", "traits": { "leadership": 3, "loyalty": 2 } },
          { "text": "الهدف النهائي الذي أسعى إليه", "traits": { "ambition": 3, "discipline": 1 } }
        ]
      },
      {
        "id": 5,
        "text": "سقط أحد رفاقك في المعركة، ما هو رد فعلك؟",
        "weight": 1,
        "options": [
          { "text": "يغضبني ذلك ويدفعني للقتال بشراسة أكبر", "traits": { "ambition": 2, "impulsiveness": 2 } },
          { "text": "أحزن عليه لكن أحافظ على تركيزي في المهمة", "traits": { "discipline": 3, "empathy": 1 } },
          { "text": "أخاطر بكل شيء لاستعادة جثمانه", "traits": { "loyalty": 3, "impulsiveness": 1 } },
          { "text": "أعدل الخطة لضمان ألا تذهب تضحيته سدى", "traits": { "leadership": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 6,
        "text": "كيف تستعد للمعارك القادمة؟",
        "weight": 1,
        "options": [
          { "text": "أتدرب بقسوة لدفع حدودي الجسدية", "traits": { "discipline": 3, "ambition": 2 } },
          { "text": "أدرس نقاط ضعف العدو والتكتيكات المناسبة", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أتدرب مع أصدقائي لنصبح أقوى معاً", "traits": { "loyalty": 2, "empathy": 2 } },
          { "text": "أشرف على تدريب وتوجيه الفرقة", "traits": { "leadership": 3, "discipline": 1 } }
        ]
      },
      {
        "id": 7,
        "text": "برأيك، ما هي أهم صفة يجب أن يمتلكها القائد؟",
        "weight": 1,
        "options": [
          { "text": "القدرة على اتخاذ القرارات القاسية بلا تردد", "traits": { "leadership": 3, "ambition": 2 } },
          { "text": "وضع حياة أتباعه فوق كل اعتبار", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "أن يكون الأقوى والأكثر انضباطاً", "traits": { "discipline": 3, "leadership": 1 } },
          { "text": "التمتع بذكاء حاد للتفوق على العدو", "traits": { "intelligence": 3, "leadership": 1 } }
        ]
      },
      {
        "id": 8,
        "text": "اكتشفت حقيقة مرعبة عن العالم، كيف تتصرف؟",
        "weight": 1.5,
        "options": [
          { "text": "أثور ضد النظام وأسعى لتدميره", "traits": { "impulsiveness": 3, "ambition": 2 } },
          { "text": "أبقي الأمر سراً لمنع الفوضى والذعر", "traits": { "leadership": 2, "discipline": 2 } },
          { "text": "أشاركها مع من أثق بهم للتخطيط للمستقبل", "traits": { "loyalty": 3, "intelligence": 2 } },
          { "text": "أبحث عن حل سلمي وتفاهم متبادل", "traits": { "empathy": 3, "intelligence": 1 } }
        ]
      },
      {
        "id": 9,
        "text": "كيف تتعامل مع الفشل أو الهزيمة؟",
        "weight": 1,
        "options": [
          { "text": "أستشيط غضباً وأعاهد نفسي ألا أفشل مجدداً", "traits": { "impulsiveness": 2, "ambition": 3 } },
          { "text": "أحلل الأخطاء وأتعلم منها بدقة", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أعتذر لمن خذلتهم وأسعى للتعويض", "traits": { "empathy": 2, "loyalty": 2 } },
          { "text": "أتقبل النتيجة وأعيد تنظيم الصفوف", "traits": { "leadership": 3, "discipline": 1 } }
        ]
      },
      {
        "id": 10,
        "text": "ما هي نقطة قوتك الحقيقية؟",
        "weight": 1,
        "options": [
          { "text": "عزيمتي التي لا تقهر", "traits": { "ambition": 3, "impulsiveness": 1 } },
          { "text": "قدرتي على قراءة المواقف المعقدة", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "إخلاصي العميق لمن أحبهم", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "قدرتي على إلهام الآخرين وقيادتهم", "traits": { "leadership": 3, "empathy": 1 } }
        ]
      }
    ]
  },
  {
    "workId": "death_note",
    "title": "Death Note",
    "category": "anime",
    "icon": "📓",
    "traitWeights": {
      "leadership": 1.1,
      "impulsiveness": 1.0,
      "intelligence": 1.5,
      "empathy": 0.8,
      "discipline": 1.2,
      "loyalty": 0.9,
      "ambition": 1.4
    },
    "characters": [
      {
        "name": "Light Yagami",
        "archetype": "rebel",
        "description": "عبقري يريد تطهير العالم من المجرمين ليصبح إله العالم الجديد",
        "traits": {
          "leadership": 9,
          "impulsiveness": 6,
          "intelligence": 10,
          "empathy": 2,
          "discipline": 8,
          "loyalty": 3,
          "ambition": 10
        }
      },
      {
        "name": "L",
        "archetype": "thinker",
        "description": "أعظم محقق في العالم، غريب الأطوار لكنه عبقري استثنائي",
        "traits": {
          "leadership": 7,
          "impulsiveness": 3,
          "intelligence": 10,
          "empathy": 4,
          "discipline": 9,
          "loyalty": 6,
          "ambition": 7
        }
      },
      {
        "name": "Misa Amane",
        "archetype": "rebel",
        "description": "عارضة أزياء وشينيكامي، مخلصة بشدة لـ Light",
        "traits": {
          "leadership": 4,
          "impulsiveness": 8,
          "intelligence": 5,
          "empathy": 6,
          "discipline": 4,
          "loyalty": 10,
          "ambition": 6
        }
      },
      {
        "name": "Near",
        "archetype": "thinker",
        "description": "خليفة L، عبقري بارد وعقلاني",
        "traits": {
          "leadership": 6,
          "impulsiveness": 2,
          "intelligence": 9,
          "empathy": 3,
          "discipline": 9,
          "loyalty": 5,
          "ambition": 8
        }
      },
      {
        "name": "Mello",
        "archetype": "rebel",
        "description": "منافس Near، عاطفي ومندفع لكنه عبقري أيضاً",
        "traits": {
          "leadership": 5,
          "impulsiveness": 9,
          "intelligence": 8,
          "empathy": 4,
          "discipline": 5,
          "loyalty": 7,
          "ambition": 9
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "إذا حصلت على قوة خارقة لتغيير العالم، ماذا ستفعل؟",
        "weight": 1,
        "options": [
          { "text": "أستخدمها لمعاقبة الأشرار", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أدرسها وأفهمها قبل أن أستخدمها", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أستخدمها لحماية من أحب", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "أخفيها ولا أثق بأحد", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 2,
        "text": "كيف تتعامل مع من يختلف معك في الرأي؟",
        "weight": 1,
        "options": [
          { "text": "أحاول إقناعهم بطرق ذكية", "traits": { "intelligence": 3, "leadership": 1 } },
          { "text": "أتجاهلهم وأكمل طريقي", "traits": { "discipline": 2, "ambition": 2 } },
          { "text": "أحترم رأيهم وأستمع لهم", "traits": { "empathy": 3 } },
          { "text": "أرى أنهم عائق يجب تخطيه", "traits": { "ambition": 3, "impulsiveness": 1 } }
        ]
      },
      {
        "id": 3,
        "text": "ما الذي يحفزك أكثر؟",
        "weight": 1,
        "options": [
          { "text": "تغيير العالم للأفضل", "traits": { "ambition": 3 } },
          { "text": "حل الألغاز والمشكلات", "traits": { "intelligence": 3 } },
          { "text": "حماية من أحبهم", "traits": { "loyalty": 3 } },
          { "text": "إثبات أنني الأفضل", "traits": { "ambition": 2, "impulsiveness": 1 } }
        ]
      },
      {
        "id": 4,
        "text": "كيف تتصرف في موقف صعب يتطلب قراراً سريعاً؟",
        "weight": 1,
        "options": [
          { "text": "أثق بحدسي وأتخذ قراراً", "traits": { "impulsiveness": 3 } },
          { "text": "أحلل كل الاحتمالات بسرعة", "traits": { "intelligence": 3 } },
          { "text": "أستشير من أثق بهم", "traits": { "loyalty": 2, "empathy": 1 } },
          { "text": "أتخذ القرار الأكثر منطقية", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 5,
        "text": "كيف ترى العدالة؟",
        "weight": 1,
        "options": [
          { "text": "العدالة هي ما أقرره", "traits": { "ambition": 3, "leadership": 2 } },
          { "text": "العدالة تحتاج إلى قواعد واضحة", "traits": { "discipline": 3 } },
          { "text": "العدالة نسبية وتعتمد على الظروف", "traits": { "intelligence": 2, "empathy": 2 } },
          { "text": "العدالة هي حماية الضعفاء", "traits": { "empathy": 3, "loyalty": 1 } }
        ]
      },
      {
        "id": 6,
        "text": "كيف تتعامل مع من يهدد أهدافك؟",
        "weight": 1,
        "options": [
          { "text": "أزيلهم من طريقي", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أدرس نقاط ضعفهم", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أحاول التفاهم معهم", "traits": { "empathy": 3 } },
          { "text": "أبحث عن حلفاء لمساندتي", "traits": { "leadership": 2, "loyalty": 2 } }
        ]
      },
      {
        "id": 7,
        "text": "ما هي أقوى صفة لديك؟",
        "weight": 1,
        "options": [
          { "text": "ذكائي الخارق", "traits": { "intelligence": 3 } },
          { "text": "إرادتي القوية", "traits": { "ambition": 3 } },
          { "text": "ولائي لمن أحب", "traits": { "loyalty": 3 } },
          { "text": "قدرتي على التخطيط", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 8,
        "text": "كيف ستصف نفسك لشخص لا يعرفك؟",
        "weight": 1.5,
        "options": [
          { "text": "عبقري يسعى لتغيير العالم", "traits": { "ambition": 3, "intelligence": 2 } },
          { "text": "محقق يبحث عن الحقيقة", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "شخص مخلص لمن حوله", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "متنافس لا يقبل الهزيمة", "traits": { "ambition": 2, "impulsiveness": 2 } }
        ]
      },
      {
        "id": 9,
        "text": "كيف تتعامل مع الفشل؟",
        "weight": 1,
        "options": [
          { "text": "أغضب وأصبح أكثر تصميماً", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أحلل أسباب الفشل بدقة", "traits": { "intelligence": 3 } },
          { "text": "أتأثر لكني أتعلم", "traits": { "empathy": 2, "discipline": 2 } },
          { "text": "أتجاوزه وأكمل طريقي", "traits": { "discipline": 3 } }
        ]
      },
      {
        "id": 10,
        "text": "هل تثق بالآخرين بسهولة؟",
        "weight": 1,
        "options": [
          { "text": "لا، الجميع مشبوهون", "traits": { "intelligence": 2, "discipline": 2 } },
          { "text": "أثق بقلة مختارة فقط", "traits": { "loyalty": 2, "intelligence": 2 } },
          { "text": "أثق بهم حتى يثبتوا العكس", "traits": { "empathy": 3 } },
          { "text": "أحتاج وقتاً لأثق", "traits": { "discipline": 2, "intelligence": 1 } }
        ]
      }
    ]
  },
  {
    "workId": "naruto",
    "title": "Naruto",
    "category": "anime",
    "icon": "🍥",
    "traitWeights": {
      "leadership": 1.2,
      "impulsiveness": 1.1,
      "intelligence": 1.3,
      "empathy": 1.0,
      "discipline": 1.2,
      "loyalty": 1.3,
      "ambition": 1.4
    },
    "characters": [
      {
        "name": "Naruto Uzumaki",
        "archetype": "rebel",
        "description": "نينجا ذو إرادة قوية، يسعى ليصبح الهوكاجي ويحمي أصدقائه مهما كلفه الأمر",
        "traits": {
          "leadership": 8,
          "impulsiveness": 8,
          "intelligence": 6,
          "empathy": 7,
          "discipline": 6,
          "loyalty": 9,
          "ambition": 10
        }
      },
      {
        "name": "Sasuke Uchiha",
        "archetype": "rebel",
        "description": "نينجا عبقري يسعى للانتقام، يميل للانعزال لكنه ملتزم بمهاراته وقوته",
        "traits": {
          "leadership": 7,
          "impulsiveness": 6,
          "intelligence": 9,
          "empathy": 4,
          "discipline": 8,
          "loyalty": 5,
          "ambition": 10
        }
      },
      {
        "name": "Sakura Haruno",
        "archetype": "protector",
        "description": "نينجا ماهرة بالطب، قوية وصبورة، مخلصة لأصدقائها وملتزمة بواجبها",
        "traits": {
          "leadership": 6,
          "impulsiveness": 4,
          "intelligence": 8,
          "empathy": 8,
          "discipline": 8,
          "loyalty": 9,
          "ambition": 7
        }
      },
      {
        "name": "Kakashi Hatake",
        "archetype": "leader",
        "description": "الهوكاجي السابق، حكيم ومتمرس، يوازن بين الانضباط والحكمة ويهتم بتوجيه الأجيال",
        "traits": {
          "leadership": 9,
          "impulsiveness": 3,
          "intelligence": 10,
          "empathy": 7,
          "discipline": 9,
          "loyalty": 8,
          "ambition": 7
        }
      },
      {
        "name": "Itachi Uchiha",
        "archetype": "protector",
        "description": "نينجا عبقري ومضحي، يتحمل ألم عائلته للحفاظ على السلام، هادئ وحكيم للغاية",
        "traits": {
          "leadership": 8,
          "impulsiveness": 2,
          "intelligence": 10,
          "empathy": 6,
          "discipline": 10,
          "loyalty": 8,
          "ambition": 9
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "إذا واجهت تحدياً كبيراً يهدد أصدقائك، ماذا ستفعل؟",
        "weight": 1,
        "options": [
          { "text": "أقاتل بكل قوتي لحمايتهم", "traits": { "ambition": 2, "loyalty": 3, "impulsiveness": 2 } },
          { "text": "أخطط بعقلانية لتجاوز الخطر", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أحاول التفاوض لتجنب الصراع", "traits": { "empathy": 3, "loyalty": 2 } },
          { "text": "أنتظر اللحظة المناسبة للهجوم", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 2,
        "text": "ما هو أهم شيء بالنسبة لك في الفريق؟",
        "weight": 1,
        "options": [
          { "text": "الصداقة والتعاون", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "القوة والمهارة", "traits": { "ambition": 3, "discipline": 2 } },
          { "text": "الحكمة والتخطيط", "traits": { "intelligence": 3, "leadership": 2 } },
          { "text": "الوفاء والتضحية", "traits": { "loyalty": 3, "discipline": 2 } }
        ]
      },
      {
        "id": 3,
        "text": "كيف تتصرف عندما يُعرض عليك فرصة للانتقام؟",
        "weight": 1,
        "options": [
          { "text": "أتخذها فوراً دون تفكير", "traits": { "impulsiveness": 3, "ambition": 2 } },
          { "text": "أفكر في العواقب وأتصرف بحكمة", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أترك الماضي وأركز على المستقبل", "traits": { "empathy": 2, "discipline": 2 } },
          { "text": "أخطط لانتقام محكم", "traits": { "intelligence": 2, "ambition": 3 } }
        ]
      },
      {
        "id": 4,
        "text": "ما الذي يحفزك أكثر في مسيرتك؟",
        "weight": 1,
        "options": [
          { "text": "الوصول لأعلى المراتب وتحقيق الأحلام", "traits": { "ambition": 3, "leadership": 2 } },
          { "text": "حماية أصدقائي وعائلتي", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "تطوير مهاراتي وقدراتي", "traits": { "discipline": 3, "intelligence": 2 } },
          { "text": "إثبات قوتي للجميع", "traits": { "ambition": 2, "impulsiveness": 2 } }
        ]
      },
      {
        "id": 5,
        "text": "كيف تتصرف إذا كان عليك الاختيار بين مهمة صعبة ومساعدة صديق؟",
        "weight": 1,
        "options": [
          { "text": "أساعد صديقي أولاً", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "أكمل المهمة لأنها أهم", "traits": { "discipline": 3, "ambition": 2 } },
          { "text": "أحاول إيجاد طريقة لأفعل الاثنين", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أقرر حسب الموقف", "traits": { "leadership": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 6,
        "text": "ما الذي يهمك أكثر في مواجهة الخصم؟",
        "weight": 1,
        "options": [
          { "text": "القوة والسيطرة", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "التخطيط والذكاء", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "حماية الآخرين من الضرر", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "تحدي نفسي لتجاوز الحدود", "traits": { "ambition": 2, "discipline": 2 } }
        ]
      },
      {
        "id": 7,
        "text": "كيف ترى قيمة الصداقة في الحياة؟",
        "weight": 1,
        "options": [
          { "text": "هي أغلى شيء ويجب حمايتها", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "مهمة لكن طريقي أهم", "traits": { "ambition": 3, "discipline": 2 } },
          { "text": "هي دعم للنجاح وليست هدفاً", "traits": { "intelligence": 2, "ambition": 2 } },
          { "text": "أحياناً يجب التضحية بها", "traits": { "discipline": 2, "impulsiveness": 2 } }
        ]
      },
      {
        "id": 8,
        "text": "ما هي أقوى صفة لديك؟",
        "weight": 1.5,
        "options": [
          { "text": "إرادتي القوية وإصراري", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "ولائي لأصدقائي", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "قدرتي على التخطيط", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "قدرتي على القيادة", "traits": { "leadership": 3, "discipline": 1 } }
        ]
      },
      {
        "id": 9,
        "text": "كيف تتعامل مع الفشل؟",
        "weight": 1,
        "options": [
          { "text": "أصبح أكثر إصراراً", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أحلل أسباب الفشل بدقة", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أطلب المساعدة من أصدقائي", "traits": { "loyalty": 2, "empathy": 2 } },
          { "text": "أتجاوزه وأكمل طريقي", "traits": { "discipline": 3 } }
        ]
      },
      {
        "id": 10,
        "text": "هل تثق بالآخرين بسهولة؟",
        "weight": 1,
        "options": [
          { "text": "لا، أثق بنفسي فقط", "traits": { "ambition": 2, "discipline": 2 } },
          { "text": "أثق بقلة مختارة فقط", "traits": { "loyalty": 2, "intelligence": 2 } },
          { "text": "أثق بهم حتى يثبتوا العكس", "traits": { "empathy": 3, "loyalty": 1 } },
          { "text": "أحتاج وقتاً لأثق", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      }
    ]
  },
  {
    "workId": "jujutsu_kaisen",
    "title": "Jujutsu Kaisen",
    "category": "anime",
    "icon": "🔮",
    "traitWeights": {
      "leadership": 1.2,
      "impulsiveness": 1.1,
      "intelligence": 1.3,
      "empathy": 1.0,
      "discipline": 1.3,
      "loyalty": 1.2,
      "ambition": 1.4
    },
    "characters": [
      {
        "name": "Yuji Itadori",
        "archetype": "rebel",
        "description": "طالب عادي يتحول إلى ساحر، شجاع ويحب مساعدة الآخرين مهما كلفه الأمر",
        "traits": {
          "leadership": 7,
          "impulsiveness": 8,
          "intelligence": 6,
          "empathy": 9,
          "discipline": 7,
          "loyalty": 9,
          "ambition": 8
        }
      },
      {
        "name": "Gojo Satoru",
        "archetype": "leader",
        "description": "أقوى ساحر، غريب الأطوار، واثق بنفسه جداً، يستخدم قوته لحماية زملائه وتعليمهم",
        "traits": {
          "leadership": 9,
          "impulsiveness": 6,
          "intelligence": 10,
          "empathy": 7,
          "discipline": 9,
          "loyalty": 8,
          "ambition": 10
        }
      },
      {
        "name": "Megumi Fushiguro",
        "archetype": "thinker",
        "description": "طالب هادئ ومتحفظ، يستخدم السحر بطريقة منهجية، يضع مهمة حماية الآخرين فوق كل شيء",
        "traits": {
          "leadership": 6,
          "impulsiveness": 4,
          "intelligence": 9,
          "empathy": 7,
          "discipline": 9,
          "loyalty": 8,
          "ambition": 8
        }
      },
      {
        "name": "Nobara Kugisaki",
        "archetype": "rebel",
        "description": "قوية وعنيدة، لا تخشى مواجهة الأعداء وتقاتل بشجاعة مع زملائها، تعتز بكرامتها",
        "traits": {
          "leadership": 7,
          "impulsiveness": 8,
          "intelligence": 7,
          "empathy": 6,
          "discipline": 7,
          "loyalty": 8,
          "ambition": 8
        }
      },
      {
        "name": "Sukuna",
        "archetype": "rebel",
        "description": "الملك الملعون، كيان شرير وقوي جداً، لا يهتم إلا بنفسه ويستمتع بالقوة والفوضى",
        "traits": {
          "leadership": 9,
          "impulsiveness": 9,
          "intelligence": 10,
          "empathy": 1,
          "discipline": 8,
          "loyalty": 1,
          "ambition": 10
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "كيف ستتصرف إذا واجهت عدوًا قوياً يهدد حياتك وحياة أصدقائك؟",
        "weight": 1,
        "options": [
          { "text": "أقاتل بكل قوتي دون تردد", "traits": { "impulsiveness": 3, "ambition": 2 } },
          { "text": "أخطط لاستراتيجية دقيقة قبل المواجهة", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أحاول حماية الجميع بأقل خسائر", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "أنتظر اللحظة المناسبة للهجوم", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 2,
        "text": "إذا كان بإمكانك استخدام قوة مظلمة للحصول على القوة، ماذا تفعل؟",
        "weight": 1,
        "options": [
          { "text": "أستخدمها فوراً لتعزيز قوتي", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أدرس العواقب أولاً قبل استخدامها", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أرفض استخدامها لأنها خطيرة", "traits": { "empathy": 2, "discipline": 2 } },
          { "text": "أستخدمها فقط لحماية الآخرين", "traits": { "loyalty": 3, "ambition": 1 } }
        ]
      },
      {
        "id": 3,
        "text": "كيف تتصرف عند مواجهة عدو مخيف أكثر منك قوة؟",
        "weight": 1,
        "options": [
          { "text": "أقاتل رغم الخطر", "traits": { "impulsiveness": 3, "ambition": 2 } },
          { "text": "أخطط بحذر قبل المواجهة", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أحاول إيجاد حل ذكي لتجنب القتال", "traits": { "intelligence": 2, "empathy": 1 } },
          { "text": "أهرب لحماية نفسي وزملائي", "traits": { "discipline": 2, "loyalty": 1 } }
        ]
      },
      {
        "id": 4,
        "text": "ما الذي يحفزك أكثر في رحلتك؟",
        "weight": 1,
        "options": [
          { "text": "أن أصبح الأقوى وأسيطر على كل شيء", "traits": { "ambition": 3, "leadership": 2 } },
          { "text": "حماية أصدقائي وزملائي", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "إتقان مهاراتي ومعرفة أسرارها", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "تحدي نفسي وتجاوز حدودي", "traits": { "ambition": 2, "impulsiveness": 2 } }
        ]
      },
      {
        "id": 5,
        "text": "إذا كان عليك الاختيار بين هدفك الشخصي ومساعدة صديقك، ماذا تفعل؟",
        "weight": 1,
        "options": [
          { "text": "أساعد صديقي أولاً", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "أكمل طريقي لأن هدفي أهم", "traits": { "ambition": 3, "discipline": 2 } },
          { "text": "أحاول إيجاد طريقة لأفعل الاثنين", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أقرر حسب الموقف", "traits": { "leadership": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 6,
        "text": "كيف ترى استخدام القوة في عالم السحر؟",
        "weight": 1,
        "options": [
          { "text": "أستخدمها لحماية الضعفاء", "traits": { "empathy": 3, "loyalty": 2 } },
          { "text": "أستخدمها لأهدافي الشخصية", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أتعلم التحكم بها لأكون الأكثر فاعلية", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أتجنب استخدام القوة إلا عند الضرورة", "traits": { "discipline": 2, "empathy": 2 } }
        ]
      },
      {
        "id": 7,
        "text": "ما هي أقوى صفة لديك؟",
        "weight": 1.5,
        "options": [
          { "text": "شجاعتي وعدم ترددي", "traits": { "impulsiveness": 3, "ambition": 1 } },
          { "text": "إصراري على تحقيق أهدافي", "traits": { "ambition": 3, "leadership": 1 } },
          { "text": "ولائي لمن أحب", "traits": { "loyalty": 3, "empathy": 1 } },
          { "text": "ذكائي وقدرتي على التخطيط", "traits": { "intelligence": 3, "discipline": 1 } }
        ]
      },
      {
        "id": 8,
        "text": "كيف تتعامل مع الفشل؟",
        "weight": 1,
        "options": [
          { "text": "أصبح أكثر إصراراً", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أحلل أسباب الفشل بدقة", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أطلب المساعدة من أصدقائي", "traits": { "loyalty": 2, "empathy": 2 } },
          { "text": "أتجاوزه وأكمل طريقي", "traits": { "discipline": 3 } }
        ]
      },
      {
        "id": 9,
        "text": "هل تثق بالآخرين بسهولة؟",
        "weight": 1,
        "options": [
          { "text": "لا، أثق بنفسي فقط", "traits": { "ambition": 2, "discipline": 2 } },
          { "text": "أثق بقلة مختارة فقط", "traits": { "loyalty": 2, "intelligence": 2 } },
          { "text": "أثق بهم حتى يثبتوا العكس", "traits": { "empathy": 3, "loyalty": 1 } },
          { "text": "أحتاج وقتاً لأثق", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      },
      {
        "id": 10,
        "text": "كيف تتعامل مع من يهدد أصدقائك؟",
        "weight": 1,
        "options": [
          { "text": "أواجهه فوراً بكل قوة", "traits": { "impulsiveness": 3, "loyalty": 2 } },
          { "text": "أخطط لمواجهة محكمة", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أحاول التفاهم أولاً", "traits": { "empathy": 3, "discipline": 1 } },
          { "text": "أبحث عن حلفاء لمساندتي", "traits": { "leadership": 2, "loyalty": 2 } }
        ]
      }
    ]
  },
  {
    "workId": "fullmetal_alchemist",
    "title": "Fullmetal Alchemist",
    "category": "anime",
    "icon": "⚙️",
    "traitWeights": {
      "leadership": 1.2,
      "impulsiveness": 1.1,
      "intelligence": 1.5,
      "empathy": 1.2,
      "discipline": 1.3,
      "loyalty": 1.3,
      "ambition": 1.4
    },
    "characters": [
      {
        "name": "Edward Elric",
        "archetype": "rebel",
        "description": "الخيميائي الفولاذي، ذكي ومندفع، يسعى لاستعادة جسده وعقله بعد تجربة فاشلة في الخيمياء",
        "traits": {
          "leadership": 8,
          "impulsiveness": 8,
          "intelligence": 9,
          "empathy": 7,
          "discipline": 7,
          "loyalty": 9,
          "ambition": 8
        }
      },
      {
        "name": "Alphonse Elric",
        "archetype": "protector",
        "description": "الأخ الأصغر لـ Edward، طيب القلب وحنون، يواجه التحديات بصبر وحكمة رغم جسده المصفوح",
        "traits": {
          "leadership": 6,
          "impulsiveness": 4,
          "intelligence": 8,
          "empathy": 10,
          "discipline": 8,
          "loyalty": 10,
          "ambition": 7
        }
      },
      {
        "name": "Roy Mustang",
        "archetype": "leader",
        "description": "الضابط الناري، بارع في التخطيط والسياسة، يسعى لتحقيق العدالة وتحقيق طموحه الشخصي",
        "traits": {
          "leadership": 9,
          "impulsiveness": 5,
          "intelligence": 9,
          "empathy": 6,
          "discipline": 9,
          "loyalty": 8,
          "ambition": 9
        }
      },
      {
        "name": "Winry Rockbell",
        "archetype": "protector",
        "description": "مهندسة الميكانيكا والطبابة، صديقة العائلة، طيبة القلب ومخلصة، تساعد الأخوين في كل الظروف",
        "traits": {
          "leadership": 6,
          "impulsiveness": 5,
          "intelligence": 8,
          "empathy": 9,
          "discipline": 8,
          "loyalty": 9,
          "ambition": 7
        }
      },
      {
        "name": "Scar",
        "archetype": "rebel",
        "description": "قاتل الانتقام، يسعى لتحقيق العدالة بطريقته الخاصة بعد مقتل عائلته، قوي ومندفع",
        "traits": {
          "leadership": 7,
          "impulsiveness": 9,
          "intelligence": 8,
          "empathy": 3,
          "discipline": 7,
          "loyalty": 4,
          "ambition": 9
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "إذا كان عليك استخدام علم الخيمياء لاستعادة شيء فقدته، ماذا تفعل؟",
        "weight": 1,
        "options": [
          { "text": "أفعل مهما كلف الأمر حتى أعيده", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أدرس المخاطر وأخطط بعناية قبل التنفيذ", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أبحث عن طريقة تساعد الآخرين بدلاً من نفسي", "traits": { "empathy": 3, "loyalty": 2 } },
          { "text": "أتجنب المخاطرة وأرضى بما فقدته", "traits": { "discipline": 2, "empathy": 1 } }
        ]
      },
      {
        "id": 2,
        "text": "ما رأيك في مبدأ التكافؤ في الخيمياء؟",
        "weight": 1,
        "options": [
          { "text": "هو قاعدة صارمة يجب احترامها دائماً", "traits": { "discipline": 3, "intelligence": 2 } },
          { "text": "يمكن كسره إذا كانت النتيجة تستحق ذلك", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أستخدمه لتحقيق الخير للآخرين", "traits": { "empathy": 3, "loyalty": 2 } },
          { "text": "أفكر في جميع العواقب قبل تطبيقه", "traits": { "intelligence": 3, "discipline": 1 } }
        ]
      },
      {
        "id": 3,
        "text": "كيف تتعامل مع الحقيقة المؤلمة؟",
        "weight": 1,
        "options": [
          { "text": "أواجهها مباشرة وأتعلم منها", "traits": { "discipline": 3, "intelligence": 1 } },
          { "text": "أحاول إيجاد طريقة لتجنب أثرها السلبي", "traits": { "intelligence": 2, "empathy": 2 } },
          { "text": "أشاركها مع من أثق بهم للحصول على دعمهم", "traits": { "loyalty": 3, "empathy": 2 } },
          { "text": "أتجاهلها وأكمل طريقي", "traits": { "ambition": 2, "impulsiveness": 2 } }
        ]
      },
      {
        "id": 4,
        "text": "هل ستضحّي بشيء عزيز لتحقيق هدف أعظم؟",
        "weight": 1,
        "options": [
          { "text": "نعم، إذا كان الهدف يستحق", "traits": { "ambition": 3, "discipline": 2 } },
          { "text": "أبحث عن طرق بديلة لتجنب التضحية", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "لا، أؤمن بحماية ما أملك أولاً", "traits": { "empathy": 3, "loyalty": 2 } },
          { "text": "أتخذ القرار بسرعة دون تفكير", "traits": { "impulsiveness": 3, "ambition": 1 } }
        ]
      },
      {
        "id": 5,
        "text": "كيف ستستخدم العلم لتحقيق العدالة؟",
        "weight": 1,
        "options": [
          { "text": "أبحث عن حلول عملية وعلمية لكل مشكلة", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أستخدمه للقوة والسيطرة", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أساعد الآخرين به دون انتظار مقابل", "traits": { "empathy": 3, "loyalty": 2 } },
          { "text": "أدرسه فقط لفهم أسرار الكون", "traits": { "intelligence": 2, "discipline": 2 } }
        ]
      },
      {
        "id": 6,
        "text": "ما الذي يحفزك أكثر في سعيك للخيمياء؟",
        "weight": 1,
        "options": [
          { "text": "استعادة ما فقدته", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "كشف الأسرار العلمية والخيميائية", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "حماية الآخرين وتحقيق العدالة", "traits": { "empathy": 3, "loyalty": 2 } },
          { "text": "تحدي نفسي وتحقيق الإنجاز الشخصي", "traits": { "ambition": 2, "discipline": 2 } }
        ]
      },
      {
        "id": 7,
        "text": "كيف تتعامل مع شخص يستغل الخيمياء لأهداف شريرة؟",
        "weight": 1.5,
        "options": [
          { "text": "أقاتله بكل قوة لحماية الآخرين", "traits": { "impulsiveness": 3, "loyalty": 2 } },
          { "text": "أدرس نقاط ضعفه وأخطط للسيطرة عليه", "traits": { "intelligence": 3, "discipline": 2 } },
          { "text": "أحاول إصلاحه أو إرشاده للطريق الصحيح", "traits": { "empathy": 3, "loyalty": 1 } },
          { "text": "أتجنب المواجهة إلا إذا اضطررت", "traits": { "discipline": 2, "empathy": 1 } }
        ]
      },
      {
        "id": 8,
        "text": "ما هي أقوى صفة لديك؟",
        "weight": 1,
        "options": [
          { "text": "ذكائي وقدرتي على التخطيط", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "إصراري على تحقيق أهدافي", "traits": { "ambition": 3, "impulsiveness": 1 } },
          { "text": "ولائي لمن أحب", "traits": { "loyalty": 3, "empathy": 1 } },
          { "text": "قدرتي على القيادة", "traits": { "leadership": 3, "discipline": 1 } }
        ]
      },
      {
        "id": 9,
        "text": "كيف تتعامل مع الفشل؟",
        "weight": 1,
        "options": [
          { "text": "أصبح أكثر إصراراً", "traits": { "ambition": 3, "impulsiveness": 2 } },
          { "text": "أحلل أسباب الفشل بدقة", "traits": { "intelligence": 3, "discipline": 1 } },
          { "text": "أطلب المساعدة من أصدقائي", "traits": { "loyalty": 2, "empathy": 2 } },
          { "text": "أتجاوزه وأكمل طريقي", "traits": { "discipline": 3 } }
        ]
      },
      {
        "id": 10,
        "text": "هل تثق بالآخرين بسهولة؟",
        "weight": 1,
        "options": [
          { "text": "لا، أثق بنفسي فقط", "traits": { "ambition": 2, "discipline": 2 } },
          { "text": "أثق بقلة مختارة فقط", "traits": { "loyalty": 2, "intelligence": 2 } },
          { "text": "أثق بهم حتى يثبتوا العكس", "traits": { "empathy": 3, "loyalty": 1 } },
          { "text": "أحتاج وقتاً لأثق", "traits": { "discipline": 2, "intelligence": 2 } }
        ]
      }
    ]
  }
];