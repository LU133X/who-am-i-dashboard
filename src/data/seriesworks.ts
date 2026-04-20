import type { WorkData } from "../engine/WhoAmIEngine";

export const seriesWorks: WorkData[] = [
  {
    "workId": "the-office-us",
    "title": "The Office (US)",
    "category": "مسلسلات",
    "icon": "briefcase",
    "traitWeights": {
      "leadership": 1.1,
      "impulsiveness": 1.0,
      "intelligence": 1.15,
      "empathy": 1.1,
      "discipline": 1.05,
      "loyalty": 1.1,
      "ambition": 1.0
    },
    "characters": [
      {
        "name": "Michael Scott",
        "archetype": "leader",
        "description": "مدير يريد أن يكون محبوباً أكثر من أي شيء، غريب الأطوار ومندفع أحياناً، لكنه طيب القلب ويهتم بفريقه بطريقته الخاصة.",
        "traits": {
          "leadership": 8,
          "impulsiveness": 9,
          "intelligence": 5,
          "empathy": 8,
          "discipline": 4,
          "loyalty": 8,
          "ambition": 7
        }
      },
      {
        "name": "Jim Halpert",
        "archetype": "thinker",
        "description": "ذكي وعملي وهادئ نسبياً، بارع في قراءة الناس، ويضيف حساً كوميدياً في العمل من خلال المقالب وروح الدعابة.",
        "traits": {
          "leadership": 6,
          "impulsiveness": 6,
          "intelligence": 9,
          "empathy": 7,
          "discipline": 6,
          "loyalty": 7,
          "ambition": 6
        }
      },
      {
        "name": "Pam Beesly",
        "archetype": "protector",
        "description": "لطيفة ومتعاطفة ومبدعة، تهتم بالعلاقات الإنسانية في المكتب وتبحث تدريجياً عن الثقة بالنفس وتحقيق ذاتها.",
        "traits": {
          "leadership": 5,
          "impulsiveness": 4,
          "intelligence": 7,
          "empathy": 9,
          "discipline": 6,
          "loyalty": 8,
          "ambition": 6
        }
      },
      {
        "name": "Dwight Schrute",
        "archetype": "leader",
        "description": "منضبط بشكل مفرط، شديد الولاء للعمل والقواعد، طموح للغاية، ويتعامل مع المكتب وكأنه مهمة رسمية كبرى.",
        "traits": {
          "leadership": 8,
          "impulsiveness": 5,
          "intelligence": 7,
          "empathy": 4,
          "discipline": 10,
          "loyalty": 9,
          "ambition": 9
        }
      },
      {
        "name": "Kevin Malone",
        "archetype": "protector",
        "description": "بسيط وعفوي، يحب الطعام والراحة، لكنه وفيّ لأصدقائه ويمنح المكتب حضوراً كوميدياً دافئاً.",
        "traits": {
          "leadership": 2,
          "impulsiveness": 5,
          "intelligence": 3,
          "empathy": 7,
          "discipline": 3,
          "loyalty": 8,
          "ambition": 2
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "في يوم عمل مزدحم، ما الدور الذي تميل للقيام به تلقائياً؟",
        "weight": 1,
        "options": [
          {
            "text": "أقود الفريق وأحاول رفع الحماس حتى لو كانت طريقتي غير تقليدية",
            "traits": {
              "leadership": 3,
              "impulsiveness": 2,
              "empathy": 1,
              "ambition": 1
            }
          },
          {
            "text": "أحل المشكلة بهدوء ومنطق وأراقب ما يحدث بذكاء",
            "traits": {
              "intelligence": 3,
              "discipline": 1,
              "leadership": 1
            }
          },
          {
            "text": "أدعم الجميع وأتأكد أن لا أحد يشعر بالضغط أو التهميش",
            "traits": {
              "empathy": 3,
              "loyalty": 2,
              "discipline": 1
            }
          },
          {
            "text": "ألتزم بالقواعد بدقة وأتأكد أن كل شيء يسير كما يجب",
            "traits": {
              "discipline": 3,
              "loyalty": 2,
              "leadership": 1
            }
          }
        ]
      },
      {
        "id": 2,
        "text": "ما الذي يصف أسلوبك في العلاقات داخل مكان العمل؟",
        "weight": 1,
        "options": [
          {
            "text": "أريد أن يحبني الجميع وأن نشعر كأننا عائلة",
            "traits": {
              "empathy": 2,
              "leadership": 1,
              "loyalty": 2,
              "impulsiveness": 1
            }
          },
          {
            "text": "أفضل علاقة مبنية على التفاهم والذكاء وروح الدعابة",
            "traits": {
              "intelligence": 2,
              "empathy": 1,
              "loyalty": 1
            }
          },
          {
            "text": "أنا شخص داعم ولطيف وأهتم بمشاعر المقربين مني جداً",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "أُظهر ولائي من خلال الأفعال والانضباط أكثر من الكلام",
            "traits": {
              "loyalty": 2,
              "discipline": 2,
              "ambition": 1
            }
          }
        ]
      },
      {
        "id": 3,
        "text": "عندما تشعر بالملل في المكتب، ماذا تفعل؟",
        "weight": 1,
        "options": [
          {
            "text": "أخلق لحظة فوضوية أو فكرة غريبة تجعل اليوم أقل مللاً",
            "traits": {
              "impulsiveness": 3,
              "leadership": 1,
              "empathy": 1
            }
          },
          {
            "text": "أقوم بمقلب ذكي أو تعليق ساخر يضحكني ويضحك من يفهمه",
            "traits": {
              "intelligence": 2,
              "impulsiveness": 2,
              "loyalty": 1
            }
          },
          {
            "text": "أتحدث مع شخص قريب مني أو أعود لشيء إبداعي أحبه",
            "traits": {
              "empathy": 2,
              "intelligence": 1,
              "discipline": 1
            }
          },
          {
            "text": "آكل شيئاً لذيذاً وأنتظر انتهاء اليوم بهدوء",
            "traits": {
              "loyalty": 1,
              "empathy": 1,
              "impulsiveness": 1
            }
          }
        ]
      },
      {
        "id": 4,
        "text": "كيف تتعامل مع شخص مزعج في العمل؟",
        "weight": 1,
        "options": [
          {
            "text": "أحاول احتواءه أو كسبه اجتماعياً حتى لو فشلت أحياناً",
            "traits": {
              "leadership": 2,
              "empathy": 2,
              "impulsiveness": 1
            }
          },
          {
            "text": "أتعامل معه عبر النكات والمقالب الذكية",
            "traits": {
              "intelligence": 2,
              "impulsiveness": 2
            }
          },
          {
            "text": "أبقى لطيفاً وأتفادى التصعيد قدر الإمكان",
            "traits": {
              "empathy": 3,
              "discipline": 1
            }
          },
          {
            "text": "أواجهه مباشرة وأعتمد على القواعد والهيبة",
            "traits": {
              "discipline": 3,
              "leadership": 2,
              "loyalty": 1
            }
          }
        ]
      },
      {
        "id": 5,
        "text": "أي نوع من الطموح يشبهك أكثر؟",
        "weight": 1,
        "options": [
          {
            "text": "أريد أن أكون مؤثراً ومحبوباً في الوقت نفسه",
            "traits": {
              "ambition": 2,
              "leadership": 2,
              "empathy": 1
            }
          },
          {
            "text": "أريد حياة ناجحة لكن دون أن أخسر راحتي أو حس الدعابة",
            "traits": {
              "intelligence": 2,
              "ambition": 1,
              "impulsiveness": 1
            }
          },
          {
            "text": "أطمح لاكتشاف نفسي والتعبير عن موهبتي بثقة",
            "traits": {
              "ambition": 2,
              "empathy": 1,
              "intelligence": 1
            }
          },
          {
            "text": "أريد الترقي والوصول للقمة عبر الجهد والانضباط",
            "traits": {
              "ambition": 3,
              "discipline": 3,
              "leadership": 1
            }
          }
        ]
      },
      {
        "id": 6,
        "text": "في الصداقة داخل العمل، ما الشيء الأهم بالنسبة لك؟",
        "weight": 1,
        "options": [
          {
            "text": "الشعور بأننا فريق مترابط مهما كانت الفوضى",
            "traits": {
              "loyalty": 2,
              "empathy": 2,
              "leadership": 1
            }
          },
          {
            "text": "المرح والذكاء والقدرة على فهم بعضنا بدون شرح كثير",
            "traits": {
              "intelligence": 2,
              "loyalty": 1,
              "empathy": 1
            }
          },
          {
            "text": "الدعم الصادق والوقوف بجانب الأصدقاء وقت الحاجة",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "الإخلاص والالتزام حتى لو كان التعبير عن المشاعر صعباً",
            "traits": {
              "loyalty": 3,
              "discipline": 2
            }
          }
        ]
      },
      {
        "id": 7,
        "text": "إذا طُلب منك تنظيم فعالية مكتبية، كيف ستتصرف؟",
        "weight": 1,
        "options": [
          {
            "text": "أحولها إلى حدث كبير ومبالغ فيه ليبقى في الذاكرة",
            "traits": {
              "leadership": 2,
              "impulsiveness": 3,
              "ambition": 1
            }
          },
          {
            "text": "أضيف لمسات ذكية ومضحكة تجعلها ممتعة بدون تعقيد",
            "traits": {
              "intelligence": 2,
              "impulsiveness": 1,
              "empathy": 1
            }
          },
          {
            "text": "أهتم بالتفاصيل التي تجعل الجميع مرتاحين وسعداء",
            "traits": {
              "empathy": 3,
              "discipline": 1,
              "loyalty": 1
            }
          },
          {
            "text": "أضع خطة محكمة جداً وأحرص على تنفيذها بدقة",
            "traits": {
              "discipline": 3,
              "leadership": 1,
              "ambition": 1
            }
          }
        ]
      },
      {
        "id": 8,
        "text": "كيف يبدو حسك الكوميدي غالباً؟",
        "weight": 1,
        "options": [
          {
            "text": "غريب وعفوي وأحياناً محرج لكنه نابع من نية طيبة",
            "traits": {
              "impulsiveness": 3,
              "empathy": 1,
              "leadership": 1
            }
          },
          {
            "text": "ساخر وذكي ويعتمد على الموقف والتوقيت",
            "traits": {
              "intelligence": 3,
              "impulsiveness": 1
            }
          },
          {
            "text": "هادئ ودافئ ويجعل الناس يرتاحون",
            "traits": {
              "empathy": 2,
              "loyalty": 1
            }
          },
          {
            "text": "بسيط ومباشر وأحياناً غير مقصود لكنه مضحك",
            "traits": {
              "loyalty": 1,
              "impulsiveness": 1,
              "empathy": 1
            }
          }
        ]
      },
      {
        "id": 9,
        "text": "ما أكبر نقطة قوة لديك في بيئة العمل؟",
        "weight": 1,
        "options": [
          {
            "text": "قدرتي على جمع الناس حولي حتى لو كنت فوضوياً",
            "traits": {
              "leadership": 3,
              "empathy": 2,
              "impulsiveness": 1
            }
          },
          {
            "text": "سرعة البديهة وفهمي للناس والمواقف",
            "traits": {
              "intelligence": 3,
              "empathy": 1
            }
          },
          {
            "text": "اللطف والثبات ودعم الآخرين نفسياً",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "الالتزام الشديد والاعتماد عليّ في تنفيذ المهام",
            "traits": {
              "discipline": 3,
              "loyalty": 2,
              "ambition": 1
            }
          }
        ]
      },
      {
        "id": 10,
        "text": "إذا حصل خلاف بين زملائك، ماذا تفعل؟",
        "weight": 1,
        "options": [
          {
            "text": "أتدخل بسرعة وأحاول إصلاح الجو حتى لو زدت الفوضى قليلاً",
            "traits": {
              "leadership": 2,
              "empathy": 2,
              "impulsiveness": 2
            }
          },
          {
            "text": "أفهم جذور المشكلة وأتعامل معها بذكاء وهدوء",
            "traits": {
              "intelligence": 3,
              "discipline": 1,
              "empathy": 1
            }
          },
          {
            "text": "أستمع للطرفين وأحاول تهدئتهم بحساسية وصدق",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "أبحث عن الحل العملي وأحسم الأمر بشكل مباشر",
            "traits": {
              "discipline": 2,
              "leadership": 2,
              "loyalty": 1
            }
          }
        ]
      },
      {
        "id": 11,
        "text": "كيف تنظر إلى القواعد في المكتب؟",
        "weight": 1,
        "options": [
          {
            "text": "هي مهمة، لكن يمكن تجاوزها إذا كان ذلك سيجعل الجو أفضل",
            "traits": {
              "leadership": 1,
              "impulsiveness": 2,
              "empathy": 1
            }
          },
          {
            "text": "أحترمها، لكني أرى أن الذكاء أهم من الالتزام الأعمى بها",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "ألتزم بها غالباً طالما أنها لا تضر الناس",
            "traits": {
              "empathy": 2,
              "discipline": 1,
              "loyalty": 1
            }
          },
          {
            "text": "القواعد أساس النظام ويجب تطبيقها بدقة",
            "traits": {
              "discipline": 3,
              "loyalty": 1,
              "leadership": 1
            }
          }
        ]
      },
      {
        "id": 12,
        "text": "أي وصف يقترب منك أكثر في نهاية المطاف؟",
        "weight": 1,
        "options": [
          {
            "text": "شخص يريد الحب والتقدير ويقود بالقلب أكثر من المنطق",
            "traits": {
              "leadership": 2,
              "empathy": 2,
              "impulsiveness": 2
            }
          },
          {
            "text": "شخص ذكي ومرح يلاحظ التفاصيل ويعرف كيف يخفف التوتر",
            "traits": {
              "intelligence": 3,
              "empathy": 1,
              "impulsiveness": 1
            }
          },
          {
            "text": "شخص حنون ومخلص ينمو بثبات ويبحث عن ذاته",
            "traits": {
              "empathy": 3,
              "loyalty": 2,
              "ambition": 1
            }
          },
          {
            "text": "شخص جاد وطموح وموثوق يثبت نفسه بالفعل والانضباط",
            "traits": {
              "discipline": 3,
              "ambition": 2,
              "loyalty": 1,
              "leadership": 1
            }
          }
        ]
      }
    ]
  },
  {
    "workId": "friends",
    "title": "Friends",
    "category": "مسلسلات",
    "icon": "tv",
    "traitWeights": {
      "leadership": 1.1,
      "impulsiveness": 1.0,
      "intelligence": 1.05,
      "empathy": 1.15,
      "discipline": 1.1,
      "loyalty": 1.2,
      "ambition": 1.0
    },
    "characters": [
      {
        "name": "Rachel Green",
        "archetype": "rebel",
        "description": "مستقلة، اجتماعية، وتبحث عن النجاح والحب معاً، وتتعلم كيف تبني حياتها بنفسها.",
        "traits": {
          "leadership": 7,
          "impulsiveness": 8,
          "intelligence": 7,
          "empathy": 7,
          "discipline": 6,
          "loyalty": 8,
          "ambition": 9
        }
      },
      {
        "name": "Monica Geller",
        "archetype": "leader",
        "description": "منظمة، تنافسية، مسؤولة، وتحب أن يكون كل شيء مرتباً ومثالياً خاصة في البيت والعمل.",
        "traits": {
          "leadership": 9,
          "impulsiveness": 4,
          "intelligence": 7,
          "empathy": 7,
          "discipline": 10,
          "loyalty": 9,
          "ambition": 8
        }
      },
      {
        "name": "Phoebe Buffay",
        "archetype": "rebel",
        "description": "حرة الروح، غريبة الأطوار، صادقة بطريقتها الخاصة، وتنظر للحياة بعين مختلفة ودافئة.",
        "traits": {
          "leadership": 5,
          "impulsiveness": 8,
          "intelligence": 7,
          "empathy": 9,
          "discipline": 4,
          "loyalty": 8,
          "ambition": 5
        }
      },
      {
        "name": "Joey Tribbiani",
        "archetype": "protector",
        "description": "بسيط، محب، وفي جداً لأصدقائه، يعيش يومه بعفوية ويهتم بمن يحب بصدق.",
        "traits": {
          "leadership": 4,
          "impulsiveness": 7,
          "intelligence": 5,
          "empathy": 8,
          "discipline": 4,
          "loyalty": 10,
          "ambition": 6
        }
      },
      {
        "name": "Chandler Bing",
        "archetype": "thinker",
        "description": "ذكي وساخر، يخفي ضعفه بالفكاهة، لكنه صديق مخلص وشريك يعتمد عليه.",
        "traits": {
          "leadership": 5,
          "impulsiveness": 5,
          "intelligence": 8,
          "empathy": 7,
          "discipline": 6,
          "loyalty": 9,
          "ambition": 6
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "في مجموعتك من الأصدقاء، ما هو الدور الذي تميل إليه غالباً؟",
        "weight": 1,
        "options": [
          {
            "text": "أقود الخطة وأتأكد أن كل شيء يسير كما يجب",
            "traits": {
              "leadership": 3,
              "discipline": 2,
              "loyalty": 1
            }
          },
          {
            "text": "أكسر الروتين وأقترح شيئاً عفوياً وممتعاً",
            "traits": {
              "impulsiveness": 3,
              "ambition": 1
            }
          },
          {
            "text": "أراقب وأحلل وأعطي أفضل رأي منطقي",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أهتم بأن يكون الجميع بخير ومندمجين",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          }
        ]
      },
      {
        "id": 2,
        "text": "عندما تقع في الحب، كيف تتصرف عادة؟",
        "weight": 1,
        "options": [
          {
            "text": "أندفع وراء مشاعري بسرعة",
            "traits": {
              "impulsiveness": 3,
              "empathy": 1
            }
          },
          {
            "text": "أفكر كثيراً قبل أي خطوة",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أبحث عن علاقة مستقرة وواضحة من البداية",
            "traits": {
              "discipline": 2,
              "loyalty": 2,
              "leadership": 1
            }
          },
          {
            "text": "أهتم أكثر بالصدق والدعم العاطفي",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          }
        ]
      },
      {
        "id": 3,
        "text": "ما الذي يحفزك أكثر في العمل؟",
        "weight": 1,
        "options": [
          {
            "text": "النجاح والتطور وإثبات نفسي",
            "traits": {
              "ambition": 3,
              "leadership": 1
            }
          },
          {
            "text": "النظام والإتقان والنتائج الممتازة",
            "traits": {
              "discipline": 3,
              "leadership": 1
            }
          },
          {
            "text": "التعلم والفهم والعمل الذكي",
            "traits": {
              "intelligence": 3,
              "ambition": 1
            }
          },
          {
            "text": "العمل مع ناس أحبهم وفي بيئة مريحة",
            "traits": {
              "loyalty": 2,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 4,
        "text": "إذا اختلفت مع صديق مقرب، ماذا تفعل؟",
        "weight": 1,
        "options": [
          {
            "text": "أواجهه مباشرة وأحاول حل المشكلة الآن",
            "traits": {
              "leadership": 2,
              "impulsiveness": 2
            }
          },
          {
            "text": "أفكر في كل التفاصيل قبل أن أتكلم",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أحاول احتواء مشاعره والمحافظة على العلاقة",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "أمزح أولاً لتخفيف التوتر ثم أتكلم",
            "traits": {
              "intelligence": 1,
              "empathy": 2,
              "loyalty": 1
            }
          }
        ]
      },
      {
        "id": 5,
        "text": "كيف يبدو يومك المثالي؟",
        "weight": 1,
        "options": [
          {
            "text": "يوم منتج ومنظم وأنجز فيه أشياء كثيرة",
            "traits": {
              "discipline": 3,
              "ambition": 1
            }
          },
          {
            "text": "يوم مليء بالمفاجآت والضحك والقرارات العفوية",
            "traits": {
              "impulsiveness": 3,
              "empathy": 1
            }
          },
          {
            "text": "يوم هادئ فيه حديث عميق أو شيء أتعلمه",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "يوم أقضيه مع أشخاص أحبهم وأدعمهم",
            "traits": {
              "loyalty": 2,
              "empathy": 3
            }
          }
        ]
      },
      {
        "id": 6,
        "text": "عندما يبدأ صديقك مشروعاً أو حلماً جديداً، كيف تدعمه؟",
        "weight": 1,
        "options": [
          {
            "text": "أشجعه ليكون أفضل وأكبر",
            "traits": {
              "ambition": 3,
              "leadership": 1
            }
          },
          {
            "text": "أساعده بخطة عملية وخطوات واضحة",
            "traits": {
              "discipline": 3,
              "leadership": 1
            }
          },
          {
            "text": "أقدم له تحليلاً ونصائح ذكية",
            "traits": {
              "intelligence": 3,
              "loyalty": 1
            }
          },
          {
            "text": "أكون بجانبه مهما كانت النتيجة",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 7,
        "text": "ما أكثر شيء يزعجك في العلاقات؟",
        "weight": 1,
        "options": [
          {
            "text": "الغموض وعدم الوضوح",
            "traits": {
              "discipline": 2,
              "intelligence": 2
            }
          },
          {
            "text": "الروتين والملل",
            "traits": {
              "impulsiveness": 3,
              "ambition": 1
            }
          },
          {
            "text": "البرود العاطفي وقلة الاهتمام",
            "traits": {
              "empathy": 3,
              "loyalty": 1
            }
          },
          {
            "text": "أن لا يقدر الطرف الآخر جهدي وطموحي",
            "traits": {
              "ambition": 3,
              "leadership": 1
            }
          }
        ]
      },
      {
        "id": 8,
        "text": "إذا حدثت فوضى مفاجئة في البيت أو العمل، ما أول رد فعل لديك؟",
        "weight": 1,
        "options": [
          {
            "text": "أبدأ بتنظيم كل شيء فوراً",
            "traits": {
              "discipline": 3,
              "leadership": 2
            }
          },
          {
            "text": "أتصرف بسرعة حتى لو بدون خطة كاملة",
            "traits": {
              "impulsiveness": 3,
              "leadership": 1
            }
          },
          {
            "text": "أحلل السبب قبل أي تصرف",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أطمئن الناس أولاً ثم أساعد",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          }
        ]
      },
      {
        "id": 9,
        "text": "أي عبارة تصفك أكثر؟",
        "weight": 1,
        "options": [
          {
            "text": "أريد أن أبني نفسي وأنجح بطريقتي",
            "traits": {
              "ambition": 3,
              "impulsiveness": 1
            }
          },
          {
            "text": "أحب أن أكون المسؤول الذي يعتمد عليه الجميع",
            "traits": {
              "leadership": 3,
              "discipline": 2
            }
          },
          {
            "text": "أفكر كثيراً، لكن غالباً أفهم الأمور بعمق",
            "traits": {
              "intelligence": 3,
              "empathy": 1
            }
          },
          {
            "text": "أهم شيء عندي الأشخاص الذين أحبهم",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 10,
        "text": "في قرار مهم يخص مستقبلك، ماذا يغلب عليك؟",
        "weight": 1,
        "options": [
          {
            "text": "أختار ما يحقق لي تقدماً واضحاً",
            "traits": {
              "ambition": 3,
              "discipline": 1
            }
          },
          {
            "text": "أختار ما أشعر أنه صحيح في اللحظة",
            "traits": {
              "impulsiveness": 3,
              "empathy": 1
            }
          },
          {
            "text": "أقارن كل الاحتمالات بعقلانية",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أفكر كيف سيؤثر القرار على من أحبهم",
            "traits": {
              "empathy": 2,
              "loyalty": 3
            }
          }
        ]
      },
      {
        "id": 11,
        "text": "ما الذي يجعل صداقاتك قوية؟",
        "weight": 1,
        "options": [
          {
            "text": "أني أبادر وأجمع الناس حولي",
            "traits": {
              "leadership": 3,
              "loyalty": 1
            }
          },
          {
            "text": "أني عفوي وممتع ولا أجعل الأمور مملة",
            "traits": {
              "impulsiveness": 3,
              "empathy": 1
            }
          },
          {
            "text": "أني أفهمهم وأعرف ماذا أقول",
            "traits": {
              "intelligence": 2,
              "empathy": 2
            }
          },
          {
            "text": "أني موجود دائماً وقت الحاجة",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 12,
        "text": "كيف تتعامل مع روتين الحياة اليومية؟",
        "weight": 1,
        "options": [
          {
            "text": "أحوله إلى جدول واضح ومريح",
            "traits": {
              "discipline": 3,
              "leadership": 1
            }
          },
          {
            "text": "أحتاج دائماً لشيء جديد يكسر الملل",
            "traits": {
              "impulsiveness": 3,
              "ambition": 1
            }
          },
          {
            "text": "أتعامل معه بهدوء طالما فيه مساحة للتفكير",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "يصير أجمل عندما أشاركه مع المقربين",
            "traits": {
              "loyalty": 2,
              "empathy": 3
            }
          }
        ]
      }
    ]
  },
  {
    "workId": "stranger-things",
    "title": "Stranger Things",
    "category": "مسلسلات",
    "icon": "🧇",
    "traitWeights": {
      "loyalty": 1.3,
      "empathy": 1.2,
      "intelligence": 1.1,
      "leadership": 1.15,
      "discipline": 1,
      "impulsiveness": 1.05,
      "ambition": 0.9
    },
    "characters": [
      {
        "name": "Eleven",
        "archetype": "protector",
        "description": "فتاة قوية بقوى خارقة، تبحث عن هويتها وتضحي لحماية أصدقائها من أخطار العالم المقلوب.",
        "traits": {
          "leadership": 6,
          "impulsiveness": 8,
          "intelligence": 6,
          "empathy": 8,
          "discipline": 5,
          "loyalty": 10,
          "ambition": 6
        }
      },
      {
        "name": "Mike Wheeler",
        "archetype": "leader",
        "description": "قائد وفيّ وشجاع، يجمع أصدقاءه ويقف إلى جانبهم مهما كانت المخاطر.",
        "traits": {
          "leadership": 9,
          "impulsiveness": 6,
          "intelligence": 7,
          "empathy": 8,
          "discipline": 7,
          "loyalty": 10,
          "ambition": 6
        }
      },
      {
        "name": "Dustin Henderson",
        "archetype": "thinker",
        "description": "ذكي وفضولي ومرِح، يعتمد على التفكير السريع والابتكار لفهم ما يحدث حوله.",
        "traits": {
          "leadership": 5,
          "impulsiveness": 5,
          "intelligence": 10,
          "empathy": 7,
          "discipline": 6,
          "loyalty": 9,
          "ambition": 6
        }
      },
      {
        "name": "Lucas Sinclair",
        "archetype": "protector",
        "description": "واقعي وحذر، يحمي أصدقاءه ويتصرف بعقلانية عندما تصبح الأمور خطيرة.",
        "traits": {
          "leadership": 7,
          "impulsiveness": 4,
          "intelligence": 7,
          "empathy": 7,
          "discipline": 8,
          "loyalty": 9,
          "ambition": 5
        }
      },
      {
        "name": "Jim Hopper",
        "archetype": "leader",
        "description": "رئيس شرطة متعب لكنه شجاع، يواجه الأخطار بعناد ويحمي من يحب بكل ما لديه.",
        "traits": {
          "leadership": 9,
          "impulsiveness": 7,
          "intelligence": 7,
          "empathy": 8,
          "discipline": 8,
          "loyalty": 9,
          "ambition": 5
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "إذا اختفى أحد أصدقائك بشكل غامض، ماذا ستفعل أولاً؟",
        "weight": 1.2,
        "options": [
          {
            "text": "أقود المجموعة وأضع خطة بحث واضحة.",
            "traits": {
              "leadership": 3,
              "discipline": 2,
              "loyalty": 2
            }
          },
          {
            "text": "أحلل الأدلة وأحاول فهم ما وراء الاختفاء.",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أنطلق فوراً للبحث عنه حتى لو كان ذلك خطيراً.",
            "traits": {
              "impulsiveness": 3,
              "loyalty": 2,
              "empathy": 1
            }
          },
          {
            "text": "أبقى قريباً من الآخرين وأحميهم أثناء البحث.",
            "traits": {
              "empathy": 2,
              "loyalty": 3,
              "discipline": 1
            }
          }
        ]
      },
      {
        "id": 2,
        "text": "كيف تتعامل مع وجود شيء خارق للطبيعة لا يفهمه أحد؟",
        "weight": 1.2,
        "options": [
          {
            "text": "أحاول دراسته وفهم قوانينه.",
            "traits": {
              "intelligence": 3,
              "discipline": 2
            }
          },
          {
            "text": "أواجهه مباشرة إذا هدد من أحب.",
            "traits": {
              "impulsiveness": 2,
              "loyalty": 2,
              "empathy": 1
            }
          },
          {
            "text": "أجمع الناس وأوزع الأدوار للتعامل معه.",
            "traits": {
              "leadership": 3,
              "discipline": 1,
              "loyalty": 1
            }
          },
          {
            "text": "أفكر أولاً في كيفية حماية الجميع منه.",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          }
        ]
      },
      {
        "id": 3,
        "text": "ما الذي يعنيه لك الأصدقاء الحقيقيون؟",
        "weight": 1,
        "options": [
          {
            "text": "هم عائلتي التي لا أتخلى عنها أبداً.",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          },
          {
            "text": "فريق يمكنني قيادته والاعتماد عليه.",
            "traits": {
              "leadership": 3,
              "discipline": 1,
              "loyalty": 1
            }
          },
          {
            "text": "أشخاص أفهمهم وأساعدهم بحلول ذكية.",
            "traits": {
              "intelligence": 2,
              "empathy": 2
            }
          },
          {
            "text": "أشخاص أضحي من أجلهم بلا تردد.",
            "traits": {
              "loyalty": 3,
              "impulsiveness": 1,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 4,
        "text": "حين تدخل مكاناً مرعباً يشبه العالم المقلوب، ما أسلوبك؟",
        "weight": 1,
        "options": [
          {
            "text": "أدخل بسرعة قبل أن يزداد الوضع سوءاً.",
            "traits": {
              "impulsiveness": 3,
              "ambition": 1
            }
          },
          {
            "text": "أتقدم بحذر وأتبع خطة دقيقة.",
            "traits": {
              "discipline": 3,
              "intelligence": 1
            }
          },
          {
            "text": "أقود الآخرين وأضمن بقاءهم معاً.",
            "traits": {
              "leadership": 3,
              "loyalty": 2
            }
          },
          {
            "text": "أراقب من يحتاج للمساعدة أولاً.",
            "traits": {
              "empathy": 3,
              "loyalty": 1
            }
          }
        ]
      },
      {
        "id": 5,
        "text": "إذا امتلكت قوة استثنائية، كيف ستستخدمها؟",
        "weight": 1,
        "options": [
          {
            "text": "لحماية أصدقائي مهما كان الثمن.",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          },
          {
            "text": "لإنهاء التهديد بسرعة حتى لو تصرفت باندفاع.",
            "traits": {
              "impulsiveness": 3,
              "ambition": 1
            }
          },
          {
            "text": "بحذر شديد وتحت سيطرة كاملة.",
            "traits": {
              "discipline": 3,
              "intelligence": 1
            }
          },
          {
            "text": "لأقود الآخرين نحو النجاة.",
            "traits": {
              "leadership": 3,
              "empathy": 1
            }
          }
        ]
      },
      {
        "id": 6,
        "text": "عندما تكون المجموعة خائفة، ماذا يكون دورك؟",
        "weight": 1,
        "options": [
          {
            "text": "أمنحهم الشجاعة وأقول لهم ماذا نفعل.",
            "traits": {
              "leadership": 3,
              "discipline": 1
            }
          },
          {
            "text": "أخفف عنهم وأقترح أفكاراً ذكية.",
            "traits": {
              "intelligence": 2,
              "empathy": 2
            }
          },
          {
            "text": "أقف أمام الخطر لحمايتهم.",
            "traits": {
              "loyalty": 2,
              "empathy": 2,
              "impulsiveness": 1
            }
          },
          {
            "text": "أبقى هادئاً وأضمن أن لا يتصرف أحد بتهور.",
            "traits": {
              "discipline": 3,
              "leadership": 1
            }
          }
        ]
      },
      {
        "id": 7,
        "text": "أي صفة تصفك أكثر في الأزمات؟",
        "weight": 1,
        "options": [
          {
            "text": "الشجاعة السريعة.",
            "traits": {
              "impulsiveness": 2,
              "ambition": 1
            }
          },
          {
            "text": "التفكير العميق.",
            "traits": {
              "intelligence": 3
            }
          },
          {
            "text": "الوفاء والحماية.",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          },
          {
            "text": "القيادة والتنظيم.",
            "traits": {
              "leadership": 3,
              "discipline": 2
            }
          }
        ]
      },
      {
        "id": 8,
        "text": "إذا تطلب إنقاذ الجميع تضحية شخصية، ماذا تفعل؟",
        "weight": 1,
        "options": [
          {
            "text": "أفعلها فوراً إذا كان ذلك سيحميهم.",
            "traits": {
              "loyalty": 3,
              "empathy": 2,
              "impulsiveness": 1
            }
          },
          {
            "text": "أبحث عن حل بديل قبل التضحية.",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أقرر بعد أن أشرح للجميع الخطة.",
            "traits": {
              "leadership": 3,
              "discipline": 1
            }
          },
          {
            "text": "أتحمل العبء وحدي كي لا يعاني الآخرون.",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          }
        ]
      },
      {
        "id": 9,
        "text": "كيف تنظر إلى المجهول؟",
        "weight": 1,
        "options": [
          {
            "text": "كتحدٍ يجب خوضه.",
            "traits": {
              "ambition": 2,
              "impulsiveness": 2
            }
          },
          {
            "text": "كلغز يجب حله.",
            "traits": {
              "intelligence": 3
            }
          },
          {
            "text": "كمسؤولية يجب إدارتها بحكمة.",
            "traits": {
              "leadership": 2,
              "discipline": 2
            }
          },
          {
            "text": "كخطر يجب أن لا يمس من أحب.",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 10,
        "text": "ما الذي يدفعك للاستمرار رغم الرعب والخسائر؟",
        "weight": 1,
        "options": [
          {
            "text": "رغبتي في حماية أحبتي.",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          },
          {
            "text": "إيماني أن عليّ قيادة الآخرين.",
            "traits": {
              "leadership": 3,
              "discipline": 1
            }
          },
          {
            "text": "فضولي لمعرفة الحقيقة كاملة.",
            "traits": {
              "intelligence": 3,
              "ambition": 1
            }
          },
          {
            "text": "رفضي للاستسلام مهما كان الثمن.",
            "traits": {
              "impulsiveness": 2,
              "ambition": 2
            }
          }
        ]
      }
    ]
  },
  {
    "workId": "breaking-bad",
    "title": "Breaking Bad",
    "category": "مسلسلات",
    "icon": "🧪",
    "traitWeights": {
      "leadership": 1.2,
      "impulsiveness": 1.0,
      "intelligence": 1.15,
      "empathy": 1.0,
      "discipline": 1.1,
      "loyalty": 1.0,
      "ambition": 1.2
    },
    "characters": [
      {
        "name": "Walter White",
        "archetype": "leader",
        "description": "مدرس كيمياء يبدأ بدافع العائلة ثم يتحول تدريجياً إلى زعيم خطير تحكمه السيطرة والطموح والكبرياء.",
        "traits": {
          "leadership": 9,
          "impulsiveness": 6,
          "intelligence": 10,
          "empathy": 3,
          "discipline": 8,
          "loyalty": 5,
          "ambition": 10
        }
      },
      {
        "name": "Jesse Pinkman",
        "archetype": "protector",
        "description": "شاب ضائع ومندفع يبحث عن معنى لنفسه، لكنه يحتفظ بقلب حي وتعاطف واضح مع من يتأذون حوله.",
        "traits": {
          "leadership": 4,
          "impulsiveness": 9,
          "intelligence": 6,
          "empathy": 8,
          "discipline": 3,
          "loyalty": 8,
          "ambition": 5
        }
      },
      {
        "name": "Hank Schrader",
        "archetype": "leader",
        "description": "عميل DEA صلب ومنضبط، يقاتل من أجل العدالة ويحركه حس الواجب وحماية عائلته.",
        "traits": {
          "leadership": 8,
          "impulsiveness": 5,
          "intelligence": 7,
          "empathy": 6,
          "discipline": 9,
          "loyalty": 9,
          "ambition": 6
        }
      },
      {
        "name": "Saul Goodman",
        "archetype": "thinker",
        "description": "محامٍ ماكر وسريع البديهة، يلتف على القواعد ويستخدم ذكاءه القانوني للبقاء وتحقيق المكاسب.",
        "traits": {
          "leadership": 5,
          "impulsiveness": 7,
          "intelligence": 9,
          "empathy": 4,
          "discipline": 4,
          "loyalty": 5,
          "ambition": 8
        }
      },
      {
        "name": "Gus Fring",
        "archetype": "leader",
        "description": "رجل أعمال شديد الانضباط وبارد الأعصاب، يبني نفوذه بصبر ودقة وقسوة محسوبة.",
        "traits": {
          "leadership": 9,
          "impulsiveness": 2,
          "intelligence": 9,
          "empathy": 2,
          "discipline": 10,
          "loyalty": 6,
          "ambition": 9
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "إذا شعرت أن الحياة ظلمتك ولم تمنحك ما تستحقه، ماذا تفعل؟",
        "weight": 1,
        "options": [
          {
            "text": "أعيد بناء موقفي وأثبت للجميع أنني أستحق أكثر مهما كان الثمن.",
            "traits": {
              "ambition": 3,
              "leadership": 2,
              "intelligence": 1
            }
          },
          {
            "text": "أتصرف بسرعة وأتمرد على الواقع حتى لو كان القرار خطيراً.",
            "traits": {
              "impulsiveness": 3,
              "ambition": 2
            }
          },
          {
            "text": "أتمسك بالقانون والواجب وأكمل طريقي بانضباط.",
            "traits": {
              "discipline": 3,
              "loyalty": 2,
              "leadership": 1
            }
          },
          {
            "text": "أبحث عن حل ذكي يحميني ويعطيني أفضلية بدون مواجهة مباشرة.",
            "traits": {
              "intelligence": 3,
              "ambition": 1
            }
          }
        ]
      },
      {
        "id": 2,
        "text": "ما الذي قد يدفعك أكثر لتجاوز الحدود الأخلاقية؟",
        "weight": 1,
        "options": [
          {
            "text": "حماية عائلتي وتأمين مستقبلهم.",
            "traits": {
              "loyalty": 3,
              "ambition": 1,
              "empathy": 1
            }
          },
          {
            "text": "إثبات قوتي وأنني لست شخصاً يمكن تجاهله.",
            "traits": {
              "ambition": 3,
              "leadership": 2
            }
          },
          {
            "text": "رد فعل لحظي تحت الضغط أو الخوف.",
            "traits": {
              "impulsiveness": 3
            }
          },
          {
            "text": "لن أفعل ذلك إلا إذا كان هناك مبرر عقلاني وخطة محكمة.",
            "traits": {
              "intelligence": 2,
              "discipline": 2
            }
          }
        ]
      },
      {
        "id": 3,
        "text": "حين ترى شخصاً قريباً منك ينهار بسبب قراراتك، كيف تتصرف؟",
        "weight": 1,
        "options": [
          {
            "text": "أشعر بالذنب بصدق وأحاول إنقاذه بأي طريقة.",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "أقنع نفسي أن ما حدث ضروري وأن الهدف أكبر.",
            "traits": {
              "ambition": 2,
              "discipline": 1,
              "leadership": 1
            }
          },
          {
            "text": "أتوتر وأتصرف باندفاع، وقد أفسد الأمور أكثر.",
            "traits": {
              "impulsiveness": 3,
              "empathy": 1
            }
          },
          {
            "text": "أحاول إدارة الموقف بعقل بارد وتقليل الخسائر.",
            "traits": {
              "intelligence": 2,
              "discipline": 2
            }
          }
        ]
      },
      {
        "id": 4,
        "text": "أي نوع من القوة يجذبك أكثر؟",
        "weight": 1,
        "options": [
          {
            "text": "أن أكون القائد الذي يفرض حضوره ويحرك الآخرين.",
            "traits": {
              "leadership": 3,
              "ambition": 2
            }
          },
          {
            "text": "أن أكون الأذكى في الغرفة وصاحب الخطة الأفضل.",
            "traits": {
              "intelligence": 3,
              "discipline": 1
            }
          },
          {
            "text": "أن أكون قادراً على كسر القواعد والنجاة دائماً.",
            "traits": {
              "impulsiveness": 2,
              "ambition": 2
            }
          },
          {
            "text": "أن أكون الشخص الذي يحمي من يحبهم وقت الخطر.",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 5,
        "text": "كيف تنظر إلى العائلة؟",
        "weight": 1,
        "options": [
          {
            "text": "هي السبب الأول لكل ما أفعله، حتى لو أخفيت ذلك وراء قرارات قاسية.",
            "traits": {
              "loyalty": 3,
              "ambition": 1
            }
          },
          {
            "text": "هي مسؤوليتي، ويجب حمايتها بالقانون والوضوح.",
            "traits": {
              "loyalty": 2,
              "discipline": 2,
              "empathy": 1
            }
          },
          {
            "text": "هي الشيء الوحيد الذي يذكرني بأنني ما زلت إنساناً.",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "هي مهمة، لكن النجاح والبقاء أحياناً يفرضان أولويات مختلفة.",
            "traits": {
              "intelligence": 1,
              "ambition": 2,
              "discipline": 1
            }
          }
        ]
      },
      {
        "id": 6,
        "text": "عندما تواجه خصماً خطيراً، ما أسلوبك؟",
        "weight": 1,
        "options": [
          {
            "text": "أخطط بصبر وأضرب في الوقت المثالي.",
            "traits": {
              "discipline": 3,
              "intelligence": 2
            }
          },
          {
            "text": "أفرض هيبتي وأجعله يعرف من المسيطر.",
            "traits": {
              "leadership": 3,
              "ambition": 1
            }
          },
          {
            "text": "أتصرف بسرعة وغضب قبل أن يسبقني.",
            "traits": {
              "impulsiveness": 3
            }
          },
          {
            "text": "أبحث عن مخرج قانوني أو حيلة ذكية تنقذني.",
            "traits": {
              "intelligence": 3,
              "impulsiveness": 1
            }
          }
        ]
      },
      {
        "id": 7,
        "text": "ما أخطر شيء في الطموح برأيك؟",
        "weight": 1,
        "options": [
          {
            "text": "أنه قد يحولك من شخص عادي إلى شخص لا يعرف التوقف.",
            "traits": {
              "ambition": 3,
              "leadership": 1
            }
          },
          {
            "text": "أنه يجعلك تبرر الأذى وكأنك تفعل الصواب.",
            "traits": {
              "intelligence": 2,
              "empathy": 1
            }
          },
          {
            "text": "أنه يبعدك عن الناس الذين كانوا يحمون روحك.",
            "traits": {
              "empathy": 3,
              "loyalty": 2
            }
          },
          {
            "text": "أنه يدفعك للمجازفة قبل أن تكون مستعداً.",
            "traits": {
              "impulsiveness": 2,
              "ambition": 2
            }
          }
        ]
      },
      {
        "id": 8,
        "text": "إذا اضطررت للعمل في بيئة خطرة، ما دورك الطبيعي؟",
        "weight": 1,
        "options": [
          {
            "text": "العقل المدبر الذي يحسب كل تفصيل.",
            "traits": {
              "intelligence": 3,
              "discipline": 2
            }
          },
          {
            "text": "الواجهة القيادية التي تدير الجميع.",
            "traits": {
              "leadership": 3,
              "discipline": 1
            }
          },
          {
            "text": "الشخص المتمرد الذي يتحرك بحرية ويأخذ المخاطر.",
            "traits": {
              "impulsiveness": 3,
              "ambition": 1
            }
          },
          {
            "text": "الشخص الذي يضمن ألا يُترك أحد خلفه.",
            "traits": {
              "loyalty": 3,
              "empathy": 2
            }
          }
        ]
      },
      {
        "id": 9,
        "text": "كيف تتعامل مع الشعور بالذنب؟",
        "weight": 1,
        "options": [
          {
            "text": "أحمله بصمت لكنه يؤثر فيّ بعمق.",
            "traits": {
              "empathy": 3,
              "loyalty": 1
            }
          },
          {
            "text": "أدفنه تحت الإنجاز والسيطرة.",
            "traits": {
              "ambition": 3,
              "leadership": 1
            }
          },
          {
            "text": "أحاول تبريره منطقياً حتى أستمر.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "أنفجر أو أتهور عندما يتراكم داخلي.",
            "traits": {
              "impulsiveness": 3
            }
          }
        ]
      },
      {
        "id": 10,
        "text": "أي عبارة تعبّر عنك أكثر؟",
        "weight": 1,
        "options": [
          {
            "text": "أريد أن أترك أثراً مهما كلّف الأمر.",
            "traits": {
              "ambition": 3,
              "leadership": 2
            }
          },
          {
            "text": "أحتاج فقط أن أعرف أنني ما زلت أملك قلباً.",
            "traits": {
              "empathy": 3,
              "loyalty": 1
            }
          },
          {
            "text": "القواعد مهمة، لأنها آخر ما يفصلنا عن الفوضى.",
            "traits": {
              "discipline": 3,
              "loyalty": 1
            }
          },
          {
            "text": "الذكاء والمرونة هما طريق النجاة الحقيقي.",
            "traits": {
              "intelligence": 3,
              "impulsiveness": 1
            }
          }
        ]
      }
    ]
  },
  {
    "workId": "game-of-thrones",
    "title": "Game of Thrones",
    "category": "مسلسلات",
    "icon": "👑",
    "traitWeights": {
      "leadership": 1.2,
      "impulsiveness": 1.0,
      "intelligence": 1.15,
      "empathy": 0.95,
      "discipline": 1.1,
      "loyalty": 1.1,
      "ambition": 1.2
    },
    "characters": [
      {
        "name": "Jon Snow",
        "archetype": "leader",
        "description": "قائد نبيل يضع الشرف والواجب فوق مصلحته الشخصية، ويحمي من يثق بهم حتى في أصعب الظروف.",
        "traits": {
          "leadership": 9,
          "impulsiveness": 4,
          "intelligence": 7,
          "empathy": 8,
          "discipline": 9,
          "loyalty": 10,
          "ambition": 5
        }
      },
      {
        "name": "Daenerys Targaryen",
        "archetype": "rebel",
        "description": "طموحة ومتحررة من القيود، ترى أن العرش حق لها وتسعى لتغيير العالم بالقوة والإرادة.",
        "traits": {
          "leadership": 9,
          "impulsiveness": 7,
          "intelligence": 7,
          "empathy": 6,
          "discipline": 7,
          "loyalty": 8,
          "ambition": 10
        }
      },
      {
        "name": "Tyrion Lannister",
        "archetype": "thinker",
        "description": "ذكي وساخر، يعتمد على العقل والكلمات والدهاء للبقاء والتأثير وسط لعبة السلطة.",
        "traits": {
          "leadership": 6,
          "impulsiveness": 3,
          "intelligence": 10,
          "empathy": 7,
          "discipline": 6,
          "loyalty": 6,
          "ambition": 7
        }
      },
      {
        "name": "Arya Stark",
        "archetype": "rebel",
        "description": "متمردة لا تقبل القيود، تسعى للعدالة بطريقتها الخاصة وتتحرك بإصرار للبقاء والانتقام.",
        "traits": {
          "leadership": 5,
          "impulsiveness": 8,
          "intelligence": 7,
          "empathy": 5,
          "discipline": 8,
          "loyalty": 8,
          "ambition": 6
        }
      },
      {
        "name": "Cersei Lannister",
        "archetype": "rebel",
        "description": "ماكرة وطموحة، تفعل أي شيء للحفاظ على السلطة وحماية مكانتها مهما كان الثمن.",
        "traits": {
          "leadership": 8,
          "impulsiveness": 6,
          "intelligence": 8,
          "empathy": 2,
          "discipline": 7,
          "loyalty": 6,
          "ambition": 10
        }
      }
    ],
    "questions": [
      {
        "id": 1,
        "text": "إذا أصبح العرش قريباً منك، ما الذي سيحدد قرارك؟",
        "weight": 1,
        "options": [
          {
            "text": "أقبله فقط إذا كان ذلك واجباً لحماية الناس.",
            "traits": {
              "leadership": 2,
              "discipline": 2,
              "loyalty": 2,
              "empathy": 1
            }
          },
          {
            "text": "أخذه لأنه حقي، وسأعيد تشكيل العالم بطريقتي.",
            "traits": {
              "ambition": 2,
              "leadership": 1,
              "impulsiveness": 1
            }
          },
          {
            "text": "أفضّل التأثير من الخلف بالعقل لا باللقب.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "العرش مجرد أداة، الأهم أن ينتقم التاريخ من الظالمين.",
            "traits": {
              "impulsiveness": 2,
              "loyalty": 1,
              "discipline": 1
            }
          }
        ]
      },
      {
        "id": 2,
        "text": "حين يطلب منك حليف مقرّب خيانة قسمك من أجل البقاء، ماذا تفعل؟",
        "weight": 1,
        "options": [
          {
            "text": "أرفض، فالشرف أهم من النجاة السهلة.",
            "traits": {
              "discipline": 2,
              "loyalty": 2,
              "empathy": 1
            }
          },
          {
            "text": "أكسر القسم إذا كان سيقودني إلى مستقبل أعظم.",
            "traits": {
              "ambition": 2,
              "impulsiveness": 1
            }
          },
          {
            "text": "أبحث عن مخرج ثالث يحميني دون خسارة الجميع.",
            "traits": {
              "intelligence": 2,
              "empathy": 1,
              "discipline": 1
            }
          },
          {
            "text": "أخون أولاً قبل أن أُخدع أنا.",
            "traits": {
              "ambition": 2,
              "intelligence": 1,
              "empathy": -1
            }
          }
        ]
      },
      {
        "id": 3,
        "text": "ما نوع القوة الذي تراه الأكثر فعالية في لعبة العروش؟",
        "weight": 1,
        "options": [
          {
            "text": "قوة توحيد الناس خلف قائد شريف.",
            "traits": {
              "leadership": 2,
              "loyalty": 2
            }
          },
          {
            "text": "قوة النار والإرادة التي تكسر الأنظمة القديمة.",
            "traits": {
              "ambition": 2,
              "impulsiveness": 1,
              "leadership": 1
            }
          },
          {
            "text": "قوة العقل والكلمة والمعلومة.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "قوة الخوف، لأنها تجعل الجميع يطيعون.",
            "traits": {
              "ambition": 2,
              "leadership": 1,
              "empathy": -1
            }
          }
        ]
      },
      {
        "id": 4,
        "text": "إذا تعرّضت عائلتك للتهديد، كيف سيكون ردك؟",
        "weight": 1,
        "options": [
          {
            "text": "أحميهم مهما كلّف الأمر، لكن دون التخلي عن مبادئي.",
            "traits": {
              "loyalty": 2,
              "discipline": 2,
              "empathy": 1
            }
          },
          {
            "text": "أحرق كل من يقف في طريقي لإنقاذهم أو استعادة حقي.",
            "traits": {
              "ambition": 2,
              "impulsiveness": 2
            }
          },
          {
            "text": "أضع خطة ذكية تضمن بقاءهم بأقل خسائر ممكنة.",
            "traits": {
              "intelligence": 2,
              "empathy": 1,
              "discipline": 1
            }
          },
          {
            "text": "أرد الضربة ببرود وقسوة ليخاف الجميع من تكرارها.",
            "traits": {
              "ambition": 2,
              "intelligence": 1,
              "empathy": -1
            }
          }
        ]
      },
      {
        "id": 5,
        "text": "كيف تتعامل مع من خانك؟",
        "weight": 1,
        "options": [
          {
            "text": "أحاسبه بعدل، لأن النظام أهم من الغضب.",
            "traits": {
              "discipline": 2,
              "leadership": 1
            }
          },
          {
            "text": "أجعله عبرة للجميع بلا تردد.",
            "traits": {
              "impulsiveness": 2,
              "ambition": 1
            }
          },
          {
            "text": "أفهم سبب الخيانة أولاً، فقد أستفيد من الحقيقة.",
            "traits": {
              "intelligence": 2,
              "empathy": 1
            }
          },
          {
            "text": "أنتظر اللحظة المثالية ثم أُسقطه تماماً.",
            "traits": {
              "intelligence": 1,
              "ambition": 2,
              "discipline": 1
            }
          }
        ]
      },
      {
        "id": 6,
        "text": "أي وصف يقترب منك أكثر أثناء الأزمات؟",
        "weight": 1,
        "options": [
          {
            "text": "أقف في المقدمة وأتحمل المسؤولية.",
            "traits": {
              "leadership": 2,
              "discipline": 1,
              "loyalty": 1
            }
          },
          {
            "text": "أتحرك بسرعة وأفرض إرادتي على الواقع.",
            "traits": {
              "impulsiveness": 2,
              "ambition": 1,
              "leadership": 1
            }
          },
          {
            "text": "أراقب، أحلل، ثم أختار أفضل ورقة للعب.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "أختفي عن الأنظار ثم أضرب حين لا يتوقعني أحد.",
            "traits": {
              "impulsiveness": 1,
              "discipline": 1,
              "loyalty": 1
            }
          }
        ]
      },
      {
        "id": 7,
        "text": "ما معنى الولاء بالنسبة لك؟",
        "weight": 1,
        "options": [
          {
            "text": "الوفاء للقسم ولمن وضعت ثقتك فيهم.",
            "traits": {
              "loyalty": 2,
              "discipline": 1,
              "empathy": 1
            }
          },
          {
            "text": "الولاء يكون لمن يشاركني رؤيتي للمستقبل.",
            "traits": {
              "ambition": 2,
              "leadership": 1
            }
          },
          {
            "text": "الولاء الحقيقي نادر، لذا يجب اختباره دائماً.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "الولاء أولاً للعائلة أو للأسماء التي لا أنساها.",
            "traits": {
              "loyalty": 2,
              "impulsiveness": 1
            }
          }
        ]
      },
      {
        "id": 8,
        "text": "إذا حكمت مملكة مضطربة، ما أولويتك الأولى؟",
        "weight": 1,
        "options": [
          {
            "text": "إرساء العدالة وكسب ثقة الناس.",
            "traits": {
              "leadership": 2,
              "empathy": 2,
              "discipline": 1
            }
          },
          {
            "text": "تحطيم خصومي وتثبيت حقي في الحكم.",
            "traits": {
              "ambition": 2,
              "impulsiveness": 1,
              "leadership": 1
            }
          },
          {
            "text": "إصلاح المجلس وبناء شبكة قرار قوية وذكية.",
            "traits": {
              "intelligence": 2,
              "leadership": 1,
              "discipline": 1
            }
          },
          {
            "text": "فرض الهيبة فوراً حتى لا يختبرني أحد.",
            "traits": {
              "ambition": 2,
              "leadership": 1,
              "empathy": -1
            }
          }
        ]
      },
      {
        "id": 9,
        "text": "أقرب موقف لك من الشرف هو:",
        "weight": 1,
        "options": [
          {
            "text": "هو أساس القرار حتى لو كان مؤلماً.",
            "traits": {
              "discipline": 2,
              "loyalty": 1,
              "empathy": 1
            }
          },
          {
            "text": "مهم، لكن لا يجب أن يمنعني من تحقيق هدفي.",
            "traits": {
              "ambition": 2,
              "leadership": 1
            }
          },
          {
            "text": "الشرف جميل، لكن النجاة تحتاج مرونة وذكاء.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "الشرف رفاهية لا يملكها من يريد البقاء.",
            "traits": {
              "ambition": 2,
              "empathy": -1,
              "intelligence": 1
            }
          }
        ]
      },
      {
        "id": 10,
        "text": "عندما تضطر للاختيار بين الرحمة والحسم، ماذا تميل إليه؟",
        "weight": 1,
        "options": [
          {
            "text": "الرحمة ما دامت لا تهدد من أحميهم.",
            "traits": {
              "empathy": 2,
              "loyalty": 1,
              "discipline": 1
            }
          },
          {
            "text": "الحسم، لأن التردد يكلّف الممالك كثيراً.",
            "traits": {
              "ambition": 2,
              "leadership": 1,
              "impulsiveness": 1
            }
          },
          {
            "text": "أوازن بينهما حسب النتائج المتوقعة.",
            "traits": {
              "intelligence": 2,
              "discipline": 1,
              "empathy": 1
            }
          },
          {
            "text": "الحسم البارد، خصوصاً مع من يهدد سلطتي.",
            "traits": {
              "ambition": 2,
              "intelligence": 1,
              "empathy": -1
            }
          }
        ]
      },
      {
        "id": 11,
        "text": "ما الذي يدفعك أكثر في عالم قاسٍ مثل ويستروس؟",
        "weight": 1,
        "options": [
          {
            "text": "الواجب تجاه الناس ومن يقاتلون معي.",
            "traits": {
              "leadership": 1,
              "loyalty": 2,
              "empathy": 1
            }
          },
          {
            "text": "استعادة ما أراه حقي المسلوب.",
            "traits": {
              "ambition": 2,
              "leadership": 1
            }
          },
          {
            "text": "البقاء عبر الفهم العميق للناس والسلطة.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "الانتقام ممن دمّروا حياتي أو عائلتي.",
            "traits": {
              "impulsiveness": 2,
              "loyalty": 1,
              "discipline": 1
            }
          }
        ]
      },
      {
        "id": 12,
        "text": "كيف تريد أن يذكرك التاريخ؟",
        "weight": 1,
        "options": [
          {
            "text": "كقائد شريف دافع عن الجميع في زمن الظلام.",
            "traits": {
              "leadership": 2,
              "loyalty": 1,
              "discipline": 1,
              "empathy": 1
            }
          },
          {
            "text": "كشخص غيّر العالم وانتزع مكانه بالقوة.",
            "traits": {
              "ambition": 2,
              "leadership": 1,
              "impulsiveness": 1
            }
          },
          {
            "text": "كعقل لا يُستهان به وسط الفوضى.",
            "traits": {
              "intelligence": 2,
              "discipline": 1
            }
          },
          {
            "text": "كشخص لا يُنسى لأن أعداءه لم ينجوا منه.",
            "traits": {
              "ambition": 2,
              "impulsiveness": 1,
              "intelligence": 1
            }
          }
        ]
      }
    ]
  }
];