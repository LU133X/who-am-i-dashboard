import type { WorkData } from "../engine/WhoAmIEngine";

export const booksWorks: WorkData[] = [
  {
    workId: "1984-george-orwell",
    title: "1984",
    author: "George Orwell",
    category: "books",
    traitWeights: {
      leadership: 1.2,
      impulsiveness: 1.15,
      intelligence: 1.25,
      empathy: 1.0,
      discipline: 1.15,
      loyalty: 1.1,
      ambition: 1.15
    },
    characters: [
      {
        name: "Winston Smith",
        archetype: "rebel",
        traits: {
          leadership: 4,
          impulsiveness: 6,
          intelligence: 9,
          empathy: 7,
          discipline: 4,
          loyalty: 3,
          ambition: 7
        },
        description: "أنت وينستون سميث — ترى زيف السلطة وتبحث عن الحرية والحقيقة حتى تحت عين المراقبة الدائمة. لديك عقل متسائل وروح متمردة، لكن الخوف والصراع الداخلي يلازمانك."
      },
      {
        name: "Julia",
        archetype: "rebel",
        traits: {
          leadership: 3,
          impulsiveness: 8,
          intelligence: 7,
          empathy: 6,
          discipline: 4,
          loyalty: 5,
          ambition: 7
        },
        description: "أنت جوليا — تمردك عملي وشخصي، وتبحث عن الحياة والمتعة والحرية الصغيرة في عالم يخنق الفرد. ترفض السلطة بطريقتك الخاصة وتفضل الفعل على التنظير."
      },
      {
        name: "O'Brien",
        archetype: "leader",
        traits: {
          leadership: 9,
          impulsiveness: 2,
          intelligence: 9,
          empathy: 2,
          discipline: 9,
          loyalty: 9,
          ambition: 8
        },
        description: "أنت أوبراين — تجسد السلطة الذكية التي تفهم الحقيقة ثم تعيد تشكيلها بالقوة. منضبط، حاد الذهن، ومخلص للنظام إلى درجة مرعبة، وتستخدم الخوف لإخضاع الآخرين."
      },
      {
        name: "Big Brother",
        archetype: "leader",
        traits: {
          leadership: 10,
          impulsiveness: 1,
          intelligence: 9,
          empathy: 1,
          discipline: 10,
          loyalty: 10,
          ambition: 10
        },
        description: "أنت الأخ الأكبر — رمز السلطة المطلقة والمراقبة الشاملة. تمثل السيطرة والانضباط وفرض الحقيقة الرسمية، حيث يصبح الخوف أداة حكم والولاء واجباً مطلقاً."
      },
      {
        name: "Emmanuel Goldstein",
        archetype: "thinker",
        traits: {
          leadership: 6,
          impulsiveness: 3,
          intelligence: 10,
          empathy: 6,
          discipline: 6,
          loyalty: 4,
          ambition: 7
        },
        description: "أنت إيمانويل غولدشتاين — رمز الفكر المعارض والتمرد ضد السلطة، وصوت يشكك في الرواية الرسمية ويبحث عن الحقيقة خلف الخوف والدعاية والمراقبة."
      }
    ],
    questions: [
      {
        id: 1,
        text: "إذا عشت في مجتمع يراقب كل حركة تقوم بها، فما الذي سيقلقك أكثر؟",
        weight: 1.2,
        options: [
          {
            text: "فقدان حريتي الداخلية وقدرتي على التفكير بحرية",
            traits: {
              intelligence: 3,
              ambition: 2,
              impulsiveness: 1
            }
          },
          {
            text: "العجز عن الاستمتاع بالحياة بعيداً عن أعين السلطة",
            traits: {
              impulsiveness: 3,
              ambition: 2,
              discipline: 0
            }
          },
          {
            text: "احتمال انهيار النظام إن غابت الرقابة",
            traits: {
              leadership: 2,
              discipline: 3,
              loyalty: 2
            }
          },
          {
            text: "مصير الناس الذين يتم سحقهم باسم الأمن",
            traits: {
              empathy: 3,
              intelligence: 1,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 2,
        text: "ما معنى الحرية بالنسبة لك؟",
        weight: 1.2,
        options: [
          {
            text: "أن أقول الحقيقة حتى لو أنكرها الجميع",
            traits: {
              intelligence: 3,
              ambition: 2,
              discipline: 1
            }
          },
          {
            text: "أن أعيش كما أريد بعيداً عن القوانين الخانقة",
            traits: {
              impulsiveness: 3,
              ambition: 2,
              loyalty: 0
            }
          },
          {
            text: "أن أمتلك القوة الكافية لتحديد ما هو مسموح وما هو ممنوع",
            traits: {
              leadership: 3,
              discipline: 2,
              ambition: 2
            }
          },
          {
            text: "أن أحمي من أحبهم من بطش النظام",
            traits: {
              empathy: 3,
              loyalty: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 3,
        text: "عندما تكتشف أن السلطة تكذب بشكل منهجي، ماذا تفعل؟",
        weight: 1,
        options: [
          {
            text: "أبدأ بجمع الأدلة وفهم كيف يتم تزوير الحقيقة",
            traits: {
              intelligence: 3,
              discipline: 2,
              ambition: 1
            }
          },
          {
            text: "أتمرد سراً وأبحث عن مساحة أتنفس فيها",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              intelligence: 1
            }
          },
          {
            text: "أستخدم الحقيقة كسلاح لإعادة إخضاع الآخرين",
            traits: {
              leadership: 3,
              discipline: 3,
              loyalty: 2
            }
          },
          {
            text: "أحاول إنقاذ من يمكن إنقاذه حتى لو بصمت",
            traits: {
              empathy: 3,
              loyalty: 2,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 4,
        text: "أي نوع من التمرد يبدو لك أكثر واقعية؟",
        weight: 1,
        options: [
          {
            text: "تمرد فكري يبدأ برفض الرواية الرسمية",
            traits: {
              intelligence: 3,
              ambition: 2,
              impulsiveness: 1
            }
          },
          {
            text: "تمرد شخصي يومي عبر كسر القواعد والعيش كما أريد",
            traits: {
              impulsiveness: 3,
              ambition: 2,
              discipline: 0
            }
          },
          {
            text: "التمرد خطر، الأفضل هو فرض النظام الكامل",
            traits: {
              leadership: 2,
              discipline: 3,
              loyalty: 3
            }
          },
          {
            text: "تمرد هدفه حماية الناس لا مجرد إسقاط السلطة",
            traits: {
              empathy: 3,
              loyalty: 2,
              ambition: 2
            }
          }
        ]
      },
      {
        id: 5,
        text: "ما السلاح الأقوى في يد السلطة بنظرك؟",
        weight: 1,
        options: [
          {
            text: "التحكم باللغة والذاكرة والتاريخ",
            traits: {
              intelligence: 3,
              discipline: 1,
              leadership: 1
            }
          },
          {
            text: "الخوف من العقاب الفوري",
            traits: {
              impulsiveness: 2,
              empathy: 1,
              intelligence: 2
            }
          },
          {
            text: "القدرة على فرض الطاعة الكاملة بلا تردد",
            traits: {
              leadership: 3,
              discipline: 3,
              loyalty: 2
            }
          },
          {
            text: "جعل الناس يخونون بعضهم بعضاً",
            traits: {
              empathy: 2,
              intelligence: 2,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 6,
        text: "إذا كان عليك الاختيار بين الحقيقة والأمان، ماذا تختار؟",
        weight: 1,
        options: [
          {
            text: "الحقيقة، حتى لو دفعت ثمناً نفسياً كبيراً",
            traits: {
              intelligence: 3,
              ambition: 2,
              discipline: 1
            }
          },
          {
            text: "أختار ما يمنحني لحظة حياة حقيقية الآن",
            traits: {
              impulsiveness: 3,
              ambition: 2,
              empathy: 1
            }
          },
          {
            text: "الأمان والاستقرار أهم من أي حقيقة فردية",
            traits: {
              discipline: 3,
              loyalty: 3,
              leadership: 2
            }
          },
          {
            text: "أختار ما يحمي الآخرين من الانهيار",
            traits: {
              empathy: 3,
              loyalty: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 7,
        text: "كيف تتعامل مع الخوف؟",
        weight: 1,
        options: [
          {
            text: "أحلله وأحاول فهم مصدره وسيطرة السلطة عليه",
            traits: {
              intelligence: 3,
              discipline: 2,
              impulsiveness: 1
            }
          },
          {
            text: "أقاومه بالاندفاع نحو ما أريده قبل فوات الأوان",
            traits: {
              impulsiveness: 3,
              ambition: 2,
              discipline: 0
            }
          },
          {
            text: "أستخدمه كأداة لضبط السلوك وفرض الولاء",
            traits: {
              leadership: 3,
              discipline: 3,
              loyalty: 2
            }
          },
          {
            text: "أتحمله بصمت إذا كان ذلك سيحمي شخصاً آخر",
            traits: {
              empathy: 3,
              loyalty: 3,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 8,
        text: "أي وصف يقترب منك أكثر داخل عالم 1984؟",
        weight: 1,
        options: [
          {
            text: "شخص يشكك، يراقب، ويسأل: من يملك الحقيقة؟",
            traits: {
              intelligence: 3,
              ambition: 2,
              empathy: 1
            }
          },
          {
            text: "شخص يعيش تمرده في التفاصيل الصغيرة واليومية",
            traits: {
              impulsiveness: 3,
              ambition: 2,
              loyalty: 0
            }
          },
          {
            text: "شخص يرى أن البشر يحتاجون إلى قبضة قوية",
            traits: {
              leadership: 3,
              discipline: 3,
              loyalty: 3
            }
          },
          {
            text: "شخص ينحاز للناس حين تتحول السلطة إلى آلة قمع",
            traits: {
              empathy: 3,
              loyalty: 2,
              intelligence: 2
            }
          }
        ]
      }
    ]
  },
  {
    workId: "the_witcher_book",
    title: "The Witcher",
    author: "Andrzej Sapkowski",
    category: "books",
    traitWeights: {
      leadership: 1.1,
      impulsiveness: 1.0,
      intelligence: 1.15,
      empathy: 1.1,
      discipline: 1.0,
      loyalty: 1.2,
      ambition: 1.05
    },
    characters: [
      {
        name: "Geralt of Rivia",
        archetype: "protector",
        traits: {
          leadership: 6,
          impulsiveness: 5,
          intelligence: 8,
          empathy: 8,
          discipline: 8,
          loyalty: 9,
          ambition: 4
        },
        description: "أنت جيرالت أوف ريفيا — صائد وحوش يسير بين الحياد والضمير. تبدو بارداً من الخارج، لكنك تتحرك بدافع حماية الضعفاء، وتؤمن أن الوحوش ليست دائماً ما تبدو عليه."
      },
      {
        name: "Yennefer of Vengerberg",
        archetype: "rebel",
        traits: {
          leadership: 8,
          impulsiveness: 6,
          intelligence: 9,
          empathy: 6,
          discipline: 8,
          loyalty: 7,
          ambition: 9
        },
        description: "أنت ينفِر أوف فينغربيرغ — ساحرة قوية لا ترضى بالقليل. تجمع بين الذكاء والطموح والقوة، وتخفي خلف صلابتها رغبة عميقة في الحب والأمومة والسيطرة على مصيرها."
      },
      {
        name: "Ciri",
        archetype: "rebel",
        traits: {
          leadership: 7,
          impulsiveness: 8,
          intelligence: 7,
          empathy: 8,
          discipline: 6,
          loyalty: 9,
          ambition: 7
        },
        description: "أنت سيري — روح حرة تحمل قدراً أكبر منها. تبحث عن هويتك بين الدم الملكي والقوة الخارقة والاختيار الشخصي، وتقاتل من أجل من تعتبرهم عائلتك."
      },
      {
        name: "Jaskier (Dandelion)",
        archetype: "protector",
        traits: {
          leadership: 5,
          impulsiveness: 7,
          intelligence: 7,
          empathy: 7,
          discipline: 4,
          loyalty: 9,
          ambition: 6
        },
        description: "أنت ياسكير (داندليون) — شاعر مرح يرى العالم كأغنية ومغامرة. تحب الحياة والقصص، لكن وفاءك الحقيقي يظهر عندما تقف إلى جانب أصدقائك في أحلك اللحظات."
      },
      {
        name: "Vesemir",
        archetype: "leader",
        traits: {
          leadership: 8,
          impulsiveness: 2,
          intelligence: 8,
          empathy: 7,
          discipline: 9,
          loyalty: 9,
          ambition: 3
        },
        description: "أنت فيسيمير — مرشد حكيم يعرف أن البقاء يحتاج صبراً وانضباطاً أكثر من القوة وحدها. تمثل معنى العائلة المختارة، وتنقل الخبرة بهدوء ومسؤولية."
      }
    ],
    questions: [
      {
        id: 1,
        text: "حين يطلب منك الناس قتل وحش، ما أول ما تفكر فيه؟",
        weight: 1.2,
        options: [
          {
            text: "هل الوحش خطر فعلاً أم أن الناس يخفون الحقيقة؟",
            traits: {
              intelligence: 2,
              empathy: 2,
              discipline: 1
            }
          },
          {
            text: "يجب حماية الأبرياء فوراً مهما كانت التفاصيل",
            traits: {
              loyalty: 2,
              empathy: 2,
              impulsiveness: 1
            }
          },
          {
            text: "الأهم أن أختار بنفسي لا أن أُستخدم من الآخرين",
            traits: {
              ambition: 2,
              impulsiveness: 2,
              leadership: 1
            }
          },
          {
            text: "سأتعامل مع الأمر بهدوء وبالطريقة الأكثر احترافية",
            traits: {
              discipline: 2,
              intelligence: 1,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 2,
        text: "كيف ترى القدر؟",
        weight: 1.2,
        options: [
          {
            text: "القدر موجود، لكن اختياراتنا هي ما يمنحه معنى",
            traits: {
              intelligence: 2,
              discipline: 1,
              ambition: 1
            }
          },
          {
            text: "أقاومه إن حاول فرض نفسه عليّ",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              leadership: 1
            }
          },
          {
            text: "أقبله إذا كان سيقودني إلى من أحب",
            traits: {
              loyalty: 3,
              empathy: 2
            }
          },
          {
            text: "أفهمه وأستعد له بدل أن أهرب منه",
            traits: {
              discipline: 2,
              intelligence: 2,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 3,
        text: "إذا خُيّرت بين الحياد والتدخل، ماذا تفعل؟",
        weight: 1,
        options: [
          {
            text: "أبقى محايداً ما لم يتعرض الضعفاء للأذى",
            traits: {
              empathy: 2,
              discipline: 2,
              loyalty: 1
            }
          },
          {
            text: "أتدخل فوراً، فالحياد أحياناً مجرد هروب",
            traits: {
              impulsiveness: 2,
              empathy: 2,
              leadership: 1
            }
          },
          {
            text: "أختار الطرف الذي يحمي مستقبلي ومستقبل من يخصني",
            traits: {
              ambition: 2,
              loyalty: 2,
              intelligence: 1
            }
          },
          {
            text: "أقيّم الموقف أولاً ثم أتحرك بخطة دقيقة",
            traits: {
              intelligence: 2,
              discipline: 2
            }
          }
        ]
      },
      {
        id: 4,
        text: "ما معنى العائلة بالنسبة لك؟",
        weight: 1,
        options: [
          {
            text: "ليست الدم فقط، بل من يبقون إلى جانبك",
            traits: {
              loyalty: 3,
              empathy: 3
            }
          },
          {
            text: "مسؤولية أحميها مهما كان الثمن",
            traits: {
              leadership: 2,
              loyalty: 2,
              discipline: 1
            }
          },
          {
            text: "شيء أشتاق إليه حتى لو أنكرت ذلك",
            traits: {
              empathy: 2,
              ambition: 1,
              intelligence: 1
            }
          },
          {
            text: "هي أيضاً مساحة أبحث فيها عن نفسي وحريتي",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 5,
        text: "ما الذي يجذبك في السحر أو القوة الخارقة؟",
        weight: 1,
        options: [
          {
            text: "المعرفة والسيطرة على الفوضى",
            traits: {
              intelligence: 3,
              discipline: 2,
              ambition: 1
            }
          },
          {
            text: "الحرية من الضعف والقيود",
            traits: {
              ambition: 3,
              impulsiveness: 1
            }
          },
          {
            text: "حماية من أحبهم من الأخطار",
            traits: {
              empathy: 2,
              loyalty: 2,
              leadership: 1
            }
          },
          {
            text: "هي عبء يجب تعلم التحكم فيه",
            traits: {
              discipline: 3,
              intelligence: 2,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 6,
        text: "عندما يسيء العالم فهمك، كيف ترد؟",
        weight: 1,
        options: [
          {
            text: "لا يهمني، أواصل طريقي بصمت",
            traits: {
              discipline: 2,
              intelligence: 1,
              ambition: 1
            }
          },
          {
            text: "أثبت لهم قوتي حتى لو صدمتهم",
            traits: {
              ambition: 2,
              leadership: 1,
              impulsiveness: 1
            }
          },
          {
            text: "أتمسك بمن يعرف حقيقتي",
            traits: {
              loyalty: 2,
              empathy: 2
            }
          },
          {
            text: "أحوّل الأمر إلى دعابة أو قصة وأكمل",
            traits: {
              impulsiveness: 2,
              intelligence: 1,
              empathy: 1
            }
          }
        ]
      },
      {
        id: 7,
        text: "أي دور يناسبك أكثر داخل مجموعة؟",
        weight: 1,
        options: [
          {
            text: "المرشد الذي يقرر عند الحاجة",
            traits: {
              leadership: 3,
              discipline: 2
            }
          },
          {
            text: "العقل الذي يقرأ ما وراء الظاهر",
            traits: {
              intelligence: 3,
              discipline: 1
            }
          },
          {
            text: "الدرع الذي يقف بين الخطر والآخرين",
            traits: {
              empathy: 2,
              loyalty: 3,
              leadership: 1
            }
          },
          {
            text: "الروح الحرة التي تدفع الجميع للحركة",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              empathy: 1
            }
          }
        ]
      },
      {
        id: 8,
        text: "إذا اضطررت لاختيار بين رغبتك الشخصية وواجبك، ماذا يغلب؟",
        weight: 1,
        options: [
          {
            text: "الواجب، حتى لو كان مؤلماً",
            traits: {
              discipline: 3,
              loyalty: 2,
              leadership: 1
            }
          },
          {
            text: "رغبتي، لأنني أرفض أن أعيش مفروضاً عليّ",
            traits: {
              impulsiveness: 2,
              ambition: 3
            }
          },
          {
            text: "أختار ما يحمي من أحب",
            traits: {
              loyalty: 3,
              empathy: 2
            }
          },
          {
            text: "أبحث عن حل ثالث يحقق الاثنين",
            traits: {
              intelligence: 2,
              leadership: 1,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 9,
        text: "كيف تتعامل مع الخوف من أن تصبح شيئاً لا تريده؟",
        weight: 1,
        options: [
          {
            text: "أواجهه بالتدريب والسيطرة على نفسي",
            traits: {
              discipline: 3,
              intelligence: 1
            }
          },
          {
            text: "أتمرد على كل من يحاول تشكيل هويتي",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "ألجأ إلى من أثق بهم لأتذكر من أنا",
            traits: {
              loyalty: 3,
              empathy: 2
            }
          },
          {
            text: "أحوّل خوفي إلى هدف أكبر أقاتل لأجله",
            traits: {
              leadership: 1,
              ambition: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 10,
        text: "ما الذي يحدد إن كان الشخص وحشاً أم لا؟",
        weight: 1,
        options: [
          {
            text: "أفعاله، لا شكله أو أصله",
            traits: {
              intelligence: 2,
              empathy: 2
            }
          },
          {
            text: "من يؤذي الأبرياء بلا ندم هو الوحش",
            traits: {
              loyalty: 2,
              empathy: 2,
              leadership: 1
            }
          },
          {
            text: "أحياناً الوحش هو من يفرض القفص عليك",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              intelligence: 1
            }
          },
          {
            text: "الأمر معقد ويحتاج حكماً هادئاً لا عاطفة فقط",
            traits: {
              discipline: 2,
              intelligence: 2
            }
          }
        ]
      }
    ]
  },
  {
    workId: "pride_and_prejudice_book",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "books",
    traitWeights: {
      leadership: 1.1,
      impulsiveness: 1.15,
      intelligence: 1.2,
      empathy: 1.1,
      discipline: 1.05,
      loyalty: 1.15,
      ambition: 1.0
    },
    characters: [
      {
        name: "Elizabeth Bennet",
        archetype: "thinker",
        description: "أنت إليزابيث بينيت — ذكية، مستقلة، وترفضين الزواج بلا حب. ترين عيوب المجتمع بوضوح، لكنك تتعلمين أيضاً تجاوز التحامل وإعادة النظر في أحكامك.",
        traits: {
          leadership: 7,
          impulsiveness: 5,
          intelligence: 10,
          empathy: 7,
          discipline: 7,
          loyalty: 8,
          ambition: 6
        }
      },
      {
        name: "Mr. Darcy",
        archetype: "leader",
        description: "أنت السيد دارسي — نبيل، مبدئي، وكريم في العمق رغم مظهرك المتحفظ والمتكبر. الحب يغيرك، لكنك لا تتخلى عن كرامتك أو مسؤوليتك تجاه من تحب.",
        traits: {
          leadership: 9,
          impulsiveness: 2,
          intelligence: 9,
          empathy: 7,
          discipline: 9,
          loyalty: 9,
          ambition: 7
        }
      },
      {
        name: "Jane Bennet",
        archetype: "protector",
        description: "أنت جين بينيت — لطيفة، هادئة، وترين الخير في الجميع. تؤمنين بالحب الصادق، وتضعين مشاعر العائلة والآخرين في مكانة عالية.",
        traits: {
          leadership: 4,
          impulsiveness: 2,
          intelligence: 7,
          empathy: 9,
          discipline: 8,
          loyalty: 9,
          ambition: 4
        }
      },
      {
        name: "Mr. Bingley",
        archetype: "protector",
        description: "أنت السيد بينغلي — طيب القلب، اجتماعي، وسهل المعشر. تبحث عن الحب والانسجام، لكنك قد تتأثر كثيراً بآراء من حولك.",
        traits: {
          leadership: 6,
          impulsiveness: 4,
          intelligence: 7,
          empathy: 9,
          discipline: 5,
          loyalty: 8,
          ambition: 5
        }
      },
      {
        name: "Lydia Bennet",
        archetype: "rebel",
        description: "أنت ليديا بينيت — متهورة، عاشقة للمتعة، وتتصرفين بدافع اللحظة دون التفكير الكافي في العواقب. رغبتك في الحرية والإثارة قد تضع العائلة في مواقف صعبة.",
        traits: {
          leadership: 4,
          impulsiveness: 10,
          intelligence: 3,
          empathy: 3,
          discipline: 1,
          loyalty: 4,
          ambition: 7
        }
      }
    ],
    questions: [
      {
        id: 1,
        text: "ما الذي يجعلك تؤمن/ين أن الزواج يستحق فعلاً؟",
        weight: 1.2,
        options: [
          {
            text: "الحب الحقيقي والاحترام المتبادل فقط",
            traits: {
              intelligence: 2,
              discipline: 1,
              loyalty: 2,
              empathy: 1
            }
          },
          {
            text: "الاستقرار الاجتماعي وموافقة العائلة",
            traits: {
              discipline: 2,
              leadership: 1,
              loyalty: 1,
              ambition: 1
            }
          },
          {
            text: "الانجذاب والمتعة والاندفاع",
            traits: {
              impulsiveness: 3,
              ambition: 1
            }
          },
          {
            text: "أن يكون الشخص طيباً ويمكن الوثوق به",
            traits: {
              empathy: 2,
              loyalty: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 2,
        text: "عندما تقابل/ين شخصاً يبدو متكبراً، ماذا تفعل/ين؟",
        weight: 1.2,
        options: [
          {
            text: "أحكم عليه بسرعة وأبتعد",
            traits: {
              impulsiveness: 2,
              intelligence: 1
            }
          },
          {
            text: "أحاول فهمه قبل إصدار الحكم",
            traits: {
              intelligence: 2,
              empathy: 2,
              discipline: 1
            }
          },
          {
            text: "أواجهه بصراحة ولا أهتم بمكانته",
            traits: {
              leadership: 1,
              impulsiveness: 1,
              intelligence: 1
            }
          },
          {
            text: "ألتزم باللباقة وأراقب أفعاله مع الوقت",
            traits: {
              discipline: 2,
              intelligence: 1,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 3,
        text: "ما هو أسوأ شيء يمكن أن يفعله شخص لعائلته؟",
        weight: 1,
        options: [
          {
            text: "أن يسبب لها فضيحة علنية",
            traits: {
              discipline: 2,
              loyalty: 2,
              leadership: 1
            }
          },
          {
            text: "أن يتخلى عنها وقت الشدة",
            traits: {
              loyalty: 3,
              empathy: 2
            }
          },
          {
            text: "أن يفرض عليها قراراتها دون حب أو فهم",
            traits: {
              intelligence: 2,
              empathy: 1
            }
          },
          {
            text: "أن يمنعها من عيش حياتها بحرية",
            traits: {
              ambition: 2,
              impulsiveness: 1
            }
          }
        ]
      },
      {
        id: 4,
        text: "كيف تتعامل/ين مع أحكام المجتمع عليك؟",
        weight: 1,
        options: [
          {
            text: "أتجاهلها وأعيش كما أريد",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "أحترمها جزئياً لكن لا أسمح لها بتحديد مصيري",
            traits: {
              intelligence: 2,
              leadership: 1,
              discipline: 1
            }
          },
          {
            text: "أحاول الحفاظ على صورتي وسمعة عائلتي",
            traits: {
              discipline: 2,
              loyalty: 2,
              leadership: 1
            }
          },
          {
            text: "أشعر بها لكن أختار اللطف والصبر",
            traits: {
              empathy: 2,
              discipline: 1,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 5,
        text: "إذا أخطأت في الحكم على شخص مهم في حياتك، ماذا تفعل/ين؟",
        weight: 1,
        options: [
          {
            text: "أعترف بخطئي وأعيد تقييمه بصدق",
            traits: {
              intelligence: 2,
              discipline: 1,
              empathy: 1
            }
          },
          {
            text: "أكابر قليلاً ثم أتراجع لاحقاً",
            traits: {
              leadership: 1,
              impulsiveness: 1,
              intelligence: 1
            }
          },
          {
            text: "أركز على نواياه الطيبة وأسامحه سريعاً",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          },
          {
            text: "أتجاهل الأمر وأمضي دون مراجعة نفسي",
            traits: {
              impulsiveness: 2,
              discipline: 0
            }
          }
        ]
      },
      {
        id: 6,
        text: "أي نوع من الحب يشبهك أكثر؟",
        weight: 1,
        options: [
          {
            text: "حب يبدأ بسوء فهم ثم ينضج بعمق",
            traits: {
              intelligence: 2,
              discipline: 1,
              loyalty: 1
            }
          },
          {
            text: "حب هادئ وصادق وخالٍ من التلاعب",
            traits: {
              empathy: 2,
              loyalty: 2,
              discipline: 1
            }
          },
          {
            text: "حب سريع ومليء بالإثارة",
            traits: {
              impulsiveness: 3,
              ambition: 1
            }
          },
          {
            text: "حب يحتاج إلى شجاعة لمواجهة المجتمع",
            traits: {
              leadership: 2,
              intelligence: 1,
              ambition: 1
            }
          }
        ]
      },
      {
        id: 7,
        text: "ما الذي يصفك داخل العائلة أكثر؟",
        weight: 1,
        options: [
          {
            text: "الشخص الذي يفكر بوضوح ويقول رأيه",
            traits: {
              intelligence: 2,
              leadership: 1
            }
          },
          {
            text: "الشخص الذي يهدئ الجميع ويحافظ على المشاعر",
            traits: {
              empathy: 2,
              loyalty: 2,
              discipline: 1
            }
          },
          {
            text: "الشخص الذي يتحمل المسؤولية عند الأزمات",
            traits: {
              leadership: 2,
              discipline: 2,
              loyalty: 1
            }
          },
          {
            text: "الشخص الذي يجلب الفوضى والحماس أينما ذهب",
            traits: {
              impulsiveness: 3,
              ambition: 1
            }
          }
        ]
      },
      {
        id: 8,
        text: "عندما تحب/ين شخصاً، ما أهم ما تريده منه؟",
        weight: 1,
        options: [
          {
            text: "أن يحترم عقلي واستقلالي",
            traits: {
              intelligence: 2,
              leadership: 1,
              discipline: 1
            }
          },
          {
            text: "أن يكون وفياً ويقف معي ومع عائلتي",
            traits: {
              loyalty: 3,
              empathy: 1
            }
          },
          {
            text: "أن يكون ممتعاً ومغامراً",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "أن يكون رقيقاً وصادق النية",
            traits: {
              empathy: 2,
              loyalty: 1,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 9,
        text: "إذا كان عليك الاختيار بين القلب والمكانة الاجتماعية، ماذا تختار/ين؟",
        weight: 1,
        options: [
          {
            text: "القلب بلا تردد",
            traits: {
              empathy: 2,
              loyalty: 2,
              impulsiveness: 1
            }
          },
          {
            text: "أحاول التوفيق بين الاثنين بعقلانية",
            traits: {
              intelligence: 2,
              discipline: 2,
              leadership: 1
            }
          },
          {
            text: "المكانة مهمة جداً ولا يمكن تجاهلها",
            traits: {
              ambition: 2,
              discipline: 1,
              leadership: 1
            }
          },
          {
            text: "أختار ما يمنحني الحرية حتى لو كان متهوراً",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          }
        ]
      },
      {
        id: 10,
        text: "كيف ترد/ين على شخص جرح كبرياءك؟",
        weight: 1,
        options: [
          {
            text: "أرد بذكاء ولمّاحة تحفظ كرامتي",
            traits: {
              intelligence: 2,
              leadership: 1
            }
          },
          {
            text: "ألتزم الصمت لكن لا أنسى بسهولة",
            traits: {
              discipline: 2,
              loyalty: 1,
              intelligence: 1
            }
          },
          {
            text: "أواجهه مباشرة وربما بحدة",
            traits: {
              leadership: 1,
              impulsiveness: 2
            }
          },
          {
            text: "أحاول تفهم السبب وأتجاوز الأمر",
            traits: {
              empathy: 2,
              discipline: 1
            }
          }
        ]
      }
    ]
  },
  {
    workId: "the_hobbit_book",
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    category: "books",
    traitWeights: {
      leadership: 1.15,
      impulsiveness: 1.1,
      intelligence: 1.05,
      empathy: 1.1,
      discipline: 1,
      loyalty: 1.15,
      ambition: 1.1
    },
    characters: [
      {
        name: "Bilbo Baggins",
        archetype: "protector",
        traits: {
          leadership: 6,
          impulsiveness: 5,
          intelligence: 8,
          empathy: 8,
          discipline: 7,
          loyalty: 9,
          ambition: 5
        },
        description: "أنت بيلبو باجنز — تبدأ كشخص بسيط يحب الراحة، لكنك تكتشف داخلك شجاعة حقيقية في قلب المغامرة. تتصرف بذكاء وتعاطف وولاء، وتثبت أن البطولة لا تحتاج إلى مظهر مخيف بل إلى قلب ثابت."
      },
      {
        name: "Gandalf",
        archetype: "leader",
        traits: {
          leadership: 9,
          impulsiveness: 2,
          intelligence: 10,
          empathy: 7,
          discipline: 8,
          loyalty: 8,
          ambition: 6
        },
        description: "أنت غاندالف — حكيم وهادئ، ترى الصورة الكبرى وتعرف متى تقود ومتى توجه الآخرين ليكتشفوا قوتهم بأنفسهم. تمتلك ذكاءً عالياً وقيادة متزنة، وتستخدم حكمتك في مواجهة الشر ودعم الخير."
      },
      {
        name: "Thorin Oakenshield",
        archetype: "leader",
        traits: {
          leadership: 9,
          impulsiveness: 6,
          intelligence: 7,
          empathy: 4,
          discipline: 8,
          loyalty: 9,
          ambition: 9
        },
        description: "أنت ثورين أوكنشيلد — قائد قوي يحمل عبء الإرث واستعادة المملكة. يحركك الشرف والطموح والولاء لشعبك، لكن اندفاعك وتمسكك بالكنز قد يدفعانك إلى صراع بين النبل والجشع."
      },
      {
        name: "Gollum",
        archetype: "rebel",
        traits: {
          leadership: 1,
          impulsiveness: 8,
          intelligence: 6,
          empathy: 1,
          discipline: 2,
          loyalty: 2,
          ambition: 7
        },
        description: "أنت غولوم — شخصية ممزقة تعيش في الظلام، تقودها الرغبة والهوس أكثر من العقل أو الرحمة. لديك دهاء واضح واندفاع كبير، لكن تعلقك بما تريد يجعلك أسير الجشع والعزلة."
      },
      {
        name: "Smaug",
        archetype: "rebel",
        traits: {
          leadership: 7,
          impulsiveness: 7,
          intelligence: 9,
          empathy: 1,
          discipline: 7,
          loyalty: 1,
          ambition: 10
        },
        description: "أنت سماوغ — قوة هائلة يحكمها الغرور والجشع. ذكي وخطير وواثق من هيمنته، وتحمي ما تملكه بشراسة مطلقة. تمثل الوجه المظلم للطموح حين يتحول إلى استحواذ وفساد."
      }
    ],
    questions: [
      {
        id: 1,
        text: "إذا طُلب منك مغادرة بيتك المريح لخوض مغامرة مجهولة، ما الذي يدفعك أكثر؟",
        weight: 1.2,
        options: [
          {
            text: "مساعدة الأصدقاء حتى لو كنت خائفاً",
            traits: {
              empathy: 3,
              loyalty: 3,
              impulsiveness: 1
            }
          },
          {
            text: "الرغبة في اكتشاف العالم وإثبات شجاعتي",
            traits: {
              ambition: 2,
              impulsiveness: 2,
              leadership: 1
            }
          },
          {
            text: "لأن لدي خطة وأرى أن الرحلة ضرورية",
            traits: {
              intelligence: 3,
              discipline: 2,
              leadership: 1
            }
          },
          {
            text: "لا أذهب إلا إذا كان هناك مكسب كبير يستحق المخاطرة",
            traits: {
              ambition: 3,
              empathy: 0,
              loyalty: 0
            }
          }
        ]
      },
      {
        id: 2,
        text: "ما معنى الشجاعة بالنسبة لك؟",
        weight: 1.2,
        options: [
          {
            text: "الاستمرار رغم الخوف لحماية من أثق بهم",
            traits: {
              loyalty: 3,
              empathy: 2,
              discipline: 1
            }
          },
          {
            text: "اتخاذ القرار الصعب وقيادة الآخرين خلال الخطر",
            traits: {
              leadership: 3,
              discipline: 2,
              ambition: 1
            }
          },
          {
            text: "التصرف بسرعة قبل أن تضيع الفرصة",
            traits: {
              impulsiveness: 3,
              ambition: 2
            }
          },
          {
            text: "التفكير بذكاء لإيجاد مخرج دون تهور",
            traits: {
              intelligence: 3,
              discipline: 2,
              impulsiveness: 0
            }
          }
        ]
      },
      {
        id: 3,
        text: "كيف تتعامل مع كنز عظيم بعد رحلة شاقة؟",
        weight: 1,
        options: [
          {
            text: "أقسمه بعدل وأفكر في مصلحة الجميع",
            traits: {
              empathy: 2,
              loyalty: 2,
              discipline: 2
            }
          },
          {
            text: "أحميه لأنه ثمرة حقي وحق قومي",
            traits: {
              leadership: 2,
              loyalty: 2,
              ambition: 2
            }
          },
          {
            text: "الكنز يجب أن يكون لي وحدي",
            traits: {
              ambition: 3,
              empathy: 0,
              loyalty: 0
            }
          },
          {
            text: "أتعامل معه بحذر لأن الجشع قد يفسد الجميع",
            traits: {
              intelligence: 3,
              discipline: 2,
              empathy: 1
            }
          }
        ]
      },
      {
        id: 4,
        text: "في فريق يسوده التوتر، ما هو دورك غالباً؟",
        weight: 1,
        options: [
          {
            text: "أهدئ الجميع وأحاول إصلاح الخلاف",
            traits: {
              empathy: 3,
              loyalty: 2,
              intelligence: 1
            }
          },
          {
            text: "أحسم القرار وأطلب من الجميع الالتزام",
            traits: {
              leadership: 3,
              discipline: 2
            }
          },
          {
            text: "أراقب بصمت ثم أقدم الحل الأذكى",
            traits: {
              intelligence: 3,
              discipline: 1
            }
          },
          {
            text: "أتجاهلهم وأتصرف وفق ما أريده أنا",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              loyalty: 0
            }
          }
        ]
      },
      {
        id: 5,
        text: "عندما تواجه مخلوقاً خطيراً أقوى منك، ماذا تفعل؟",
        weight: 1,
        options: [
          {
            text: "أستخدم الذكاء والكلمات لأكسب الوقت",
            traits: {
              intelligence: 3,
              discipline: 2,
              impulsiveness: 0
            }
          },
          {
            text: "أقف بثبات لحماية الآخرين مهما كان الثمن",
            traits: {
              loyalty: 3,
              leadership: 2,
              empathy: 2
            }
          },
          {
            text: "أهاجم فوراً قبل أن يسيطر عليّ الخوف",
            traits: {
              impulsiveness: 3,
              ambition: 1
            }
          },
          {
            text: "أبحث عن نقطة ضعفه وأخطط لإسقاطه لاحقاً",
            traits: {
              intelligence: 2,
              ambition: 2,
              discipline: 2
            }
          }
        ]
      },
      {
        id: 6,
        text: "أي نوع من الصداقة تفضله؟",
        weight: 1,
        options: [
          {
            text: "صداقة مبنية على الوفاء في الأوقات الصعبة",
            traits: {
              loyalty: 3,
              empathy: 2
            }
          },
          {
            text: "صداقة تقوم على الإلهام والنمو المشترك",
            traits: {
              leadership: 1,
              intelligence: 2,
              empathy: 1
            }
          },
          {
            text: "أفضل الاعتماد على نفسي أكثر من الآخرين",
            traits: {
              ambition: 2,
              loyalty: 0,
              empathy: 0
            }
          },
          {
            text: "صداقة تمنحني الحرية ولا تقيد قراراتي",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 7,
        text: "ما الذي يمكن أن يفسد أفضل الناس في نظرك؟",
        weight: 1,
        options: [
          {
            text: "الجشع والرغبة في الامتلاك",
            traits: {
              intelligence: 2,
              empathy: 1,
              ambition: 0
            }
          },
          {
            text: "الخوف الذي يجعلهم يتركون من يحبون",
            traits: {
              loyalty: 2,
              empathy: 2
            }
          },
          {
            text: "التهور واتخاذ قرارات بلا تفكير",
            traits: {
              discipline: 2,
              intelligence: 2,
              impulsiveness: 0
            }
          },
          {
            text: "الضعف أمام القوة والثروة",
            traits: {
              ambition: 2,
              leadership: 1,
              empathy: 0
            }
          }
        ]
      },
      {
        id: 8,
        text: "في صراع الخير والشر، ما الذي يحدد موقفك؟",
        weight: 1,
        options: [
          {
            text: "الوقوف مع الضعفاء والمظلومين",
            traits: {
              empathy: 3,
              loyalty: 2
            }
          },
          {
            text: "اختيار ما يحفظ التوازن ويمنع الكارثة",
            traits: {
              intelligence: 3,
              discipline: 2,
              leadership: 1
            }
          },
          {
            text: "الوقوف مع من يملك القوة الأعلى",
            traits: {
              ambition: 3,
              empathy: 0,
              loyalty: 0
            }
          },
          {
            text: "أفعل ما أراه مناسباً حتى لو خالف الجميع",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 9,
        text: "إذا امتلكت شيئاً ثميناً جداً، كيف تتصرف غالباً؟",
        weight: 1,
        options: [
          {
            text: "أستخدمه فقط إذا كان سيفيد الآخرين",
            traits: {
              empathy: 2,
              loyalty: 2,
              discipline: 2
            }
          },
          {
            text: "أحميه بحذر وأفكر في عواقب استعماله",
            traits: {
              intelligence: 3,
              discipline: 2
            }
          },
          {
            text: "أتمسك به بشدة ولا أثق بأحد بشأنه",
            traits: {
              ambition: 3,
              loyalty: 0,
              empathy: 0
            }
          },
          {
            text: "أجربه فوراً بدافع الفضول أو الحماس",
            traits: {
              impulsiveness: 3,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 10,
        text: "أي وصف يشبهك أكثر في نهاية رحلة طويلة؟",
        weight: 1,
        options: [
          {
            text: "عدت أقوى من الداخل وأكثر فهماً لنفسي",
            traits: {
              intelligence: 2,
              empathy: 2,
              loyalty: 2
            }
          },
          {
            text: "أثبت أنني قادر على القيادة وتحمل المسؤولية",
            traits: {
              leadership: 3,
              discipline: 2
            }
          },
          {
            text: "حققت هدفي مهما كان الثمن",
            traits: {
              ambition: 3,
              impulsiveness: 1,
              empathy: 0
            }
          },
          {
            text: "أنقذت من أستطيع لأن ذلك هو الأهم",
            traits: {
              empathy: 3,
              loyalty: 3,
              leadership: 1
            }
          }
        ]
      }
    ]
  },
  {
   workId: "the-silent-patient-book",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "books",
    traitWeights: {
      leadership: 1.0,
      impulsiveness: 1.15,
      intelligence: 1.25,
      empathy: 1.1,
      discipline: 1.0,
      loyalty: 1.15,
      ambition: 1.05
    },
    characters: [
      {
        name: "Alicia Berenson",
        archetype: "thinker",
        description: "أنت أليسيا بيرنسون — شخصية غامضة وعميقة، تعبر عن ألمها عبر الفن والصمت. تحمل صدمة نفسية كبيرة، وتخفي خلف هدوئك حقيقة معقدة بين الخيانة والوجع.",
        traits: {
          leadership: 3,
          impulsiveness: 7,
          intelligence: 9,
          empathy: 5,
          discipline: 7,
          loyalty: 6,
          ambition: 7
        }
      },
      {
        name: "Theo Faber",
        archetype: "thinker",
        description: "أنت ثيو فابر — محلل نفسي يسعى خلف الحقيقة وسط الصمت والغموض. تبدو متعاطفاً وحامياً للآخرين، لكن داخلك مليء بالأسرار والتناقضات.",
        traits: {
          leadership: 5,
          impulsiveness: 4,
          intelligence: 9,
          empathy: 8,
          discipline: 7,
          loyalty: 6,
          ambition: 7
        }
      },
      {
        name: "Max Berenson",
        archetype: "rebel",
        description: "أنت ماكس بيرنسون — شخصية جذابة وطموحة، تحيط بها الشكوك والرغبات المعقدة. لديك حضور قوي، لكن الخيانة والرغبة في السيطرة ترسمان جانباً مظلماً منك.",
        traits: {
          leadership: 7,
          impulsiveness: 7,
          intelligence: 6,
          empathy: 3,
          discipline: 6,
          loyalty: 2,
          ambition: 9
        }
      },
      {
        name: "Christian",
        archetype: "leader",
        description: "أنت كريستيان — قائد عملي داخل العيادة، يحاول حفظ النظام والسيطرة وسط عالم من الصدمة النفسية والأسرار. تميل للحماية واتخاذ القرار تحت الضغط.",
        traits: {
          leadership: 8,
          impulsiveness: 3,
          intelligence: 7,
          empathy: 7,
          discipline: 9,
          loyalty: 7,
          ambition: 6
        }
      },
      {
        name: "Paul Rose",
        archetype: "protector",
        description: "أنت بول روز — شخصية هادئة وحامية، تقدم الرعاية والاهتمام في مساحة يملؤها الصمت والاضطراب. ولاؤك وتعاطفك يجعلانك سنداً لمن حولك.",
        traits: {
          leadership: 4,
          impulsiveness: 3,
          intelligence: 6,
          empathy: 9,
          discipline: 7,
          loyalty: 9,
          ambition: 4
        }
      }
    ],
    questions: [
      {
        id: 1,
        text: "حين يختار شخص ما الصمت الكامل بعد حدث صادم، ما الذي يبدو أقرب لطريقتك في فهمه؟",
        weight: 1.2,
        options: [
          {
            text: "الصمت قد يكون وسيلة ذكية لحماية الحقيقة أو إخفائها",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "الصمت صرخة ألم نفسية لا يفهمها الآخرون بسهولة",
            traits: {
              empathy: 2,
              loyalty: 1
            }
          },
          {
            text: "الصمت يثيرني لكسر القواعد والوصول للحقيقة بأي طريقة",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "يجب احتواء الموقف بهدوء وقيادة من حولي لفهم ما يحدث",
            traits: {
              leadership: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 2,
        text: "إذا واجهت لغزاً نفسياً غامضاً، فما أول ما يجذبك إليه؟",
        weight: 1.2,
        options: [
          {
            text: "تحليل التفاصيل الخفية وربطها ببعضها",
            traits: {
              intelligence: 3,
              discipline: 1
            }
          },
          {
            text: "فهم الجرح العاطفي خلف السلوك",
            traits: {
              empathy: 3,
              loyalty: 1
            }
          },
          {
            text: "التصرف بسرعة قبل أن تضيع الحقيقة",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "إدارة المشهد وضبط الجميع حتى تنكشف الأمور",
            traits: {
              leadership: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 3,
        text: "ما الأقرب لشعورك تجاه الخيانة؟",
        weight: 1,
        options: [
          {
            text: "الخيانة تكسر الثقة وتغير نظرتي للناس بالكامل",
            traits: {
              loyalty: 3,
              empathy: 1
            }
          },
          {
            text: "الخيانة تحتاج فهماً لأسبابها قبل الحكم عليها",
            traits: {
              intelligence: 2,
              empathy: 1
            }
          },
          {
            text: "الخيانة تدفعني لرد فعل فوري وحاد",
            traits: {
              impulsiveness: 3,
              ambition: 1
            }
          },
          {
            text: "الخيانة اختبار للسيطرة والانضباط في أصعب اللحظات",
            traits: {
              discipline: 2,
              leadership: 2
            }
          }
        ]
      },
      {
        id: 4,
        text: "كيف ترى الفن عندما يرتبط بالصدمة النفسية؟",
        weight: 1,
        options: [
          {
            text: "الفن لغة ذكية تكشف ما تعجز الكلمات عن قوله",
            traits: {
              intelligence: 2,
              ambition: 1
            }
          },
          {
            text: "الفن مساحة شفاء وتعاطف مع الألم الداخلي",
            traits: {
              empathy: 3,
              loyalty: 1
            }
          },
          {
            text: "الفن قد يكون تمرداً صامتاً ضد الواقع",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "الفن يجب أن يوجَّه ويُنظَّم ليحمل معنى واضحاً",
            traits: {
              discipline: 2,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 5,
        text: "عندما تشك أن الحقيقة مخفية عمداً، ماذا تفعل؟",
        weight: 1,
        options: [
          {
            text: "أجمع الأدلة بصبر حتى تتضح الصورة",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "أحاول كسب ثقة الشخص أولاً ليكشف ما بداخله",
            traits: {
              empathy: 2,
              loyalty: 1
            }
          },
          {
            text: "أضغط مباشرة لكشف ما يتم إخفاؤه",
            traits: {
              impulsiveness: 3,
              leadership: 1
            }
          },
          {
            text: "أتحكم في الوضع وأدير المواجهة بنفسي",
            traits: {
              leadership: 2,
              ambition: 1
            }
          }
        ]
      },
      {
        id: 6,
        text: "ما الذي يحركك أكثر في المواقف المعقدة؟",
        weight: 1,
        options: [
          {
            text: "فهم الحقيقة مهما كانت مؤلمة",
            traits: {
              intelligence: 3,
              ambition: 1
            }
          },
          {
            text: "حماية الشخص الأكثر هشاشة",
            traits: {
              empathy: 2,
              loyalty: 1
            }
          },
          {
            text: "الرغبة في كسر الجمود وتحريك الأحداث",
            traits: {
              impulsiveness: 3,
              ambition: 1
            }
          },
          {
            text: "فرض النظام والاتجاه الواضح",
            traits: {
              leadership: 2,
              discipline: 2
            }
          }
        ]
      },
      {
        id: 7,
        text: "إذا كنت داخل مؤسسة نفسية مليئة بالأسرار، فأي دور يناسبك أكثر؟",
        weight: 1,
        options: [
          {
            text: "المحلل الذي يقرأ ما وراء السلوك",
            traits: {
              intelligence: 3,
              discipline: 1
            }
          },
          {
            text: "الداعم الذي يمنح المرضى الأمان",
            traits: {
              empathy: 3,
              loyalty: 1
            }
          },
          {
            text: "الشخص الذي يغامر بخرق القواعد لكشف المستور",
            traits: {
              impulsiveness: 3,
              ambition: 1
            }
          },
          {
            text: "المدير الذي يضبط الإيقاع ويتخذ القرار",
            traits: {
              leadership: 3,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 8,
        text: "أي عبارة تعبر عنك أكثر؟",
        weight: 1,
        options: [
          {
            text: "خلف كل صمت قصة تحتاج عقلاً يفككها",
            traits: {
              intelligence: 3,
              discipline: 1
            }
          },
          {
            text: "خلف كل صدمة إنسان يحتاج من يفهمه",
            traits: {
              empathy: 3,
              loyalty: 1
            }
          },
          {
            text: "الحقيقة لا تظهر إلا عندما نهزّ السكون",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "الفوضى تحتاج من يقودها نحو الوضوح",
            traits: {
              leadership: 2,
              discipline: 1
            }
          }
        ]
      }
    ]
  }
];