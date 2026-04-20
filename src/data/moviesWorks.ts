
import type { WorkData } from "../engine/WhoAmIEngine";

export const moviesWorks: WorkData[] = [
  {
    workId: "the_matrix",
    title: "The Matrix",
    category: "movies",
    icon: "💊",
    traitWeights: {
      leadership: 1.2,
      impulsiveness: 1.1,
      intelligence: 1.2,
      empathy: 1,
      discipline: 1.1,
      loyalty: 1.2,
      ambition: 1.1
    },
    characters: [
      {
        name: "Neo",
        archetype: "rebel",
        description: "شخص عادي يكتشف أن العالم وهم، ثم يختار الحقيقة ويسير نحو قدره كمختار يغيّر القواعد.",
        traits: {
          leadership: 7,
          impulsiveness: 8,
          intelligence: 8,
          empathy: 7,
          discipline: 6,
          loyalty: 8,
          ambition: 7
        }
      },
      {
        name: "Morpheus",
        archetype: "leader",
        description: "قائد مؤمن بالحقيقة وبالنبوة، يوجّه الآخرين بثبات ويخاطر بكل شيء من أجل الحرية.",
        traits: {
          leadership: 10,
          impulsiveness: 4,
          intelligence: 8,
          empathy: 7,
          discipline: 9,
          loyalty: 10,
          ambition: 8
        }
      },
      {
        name: "Trinity",
        archetype: "protector",
        description: "مقاتلة قوية ومخلصة، تجمع بين الحسم والشجاعة والارتباط العميق بمن تؤمن بهم.",
        traits: {
          leadership: 7,
          impulsiveness: 6,
          intelligence: 8,
          empathy: 8,
          discipline: 8,
          loyalty: 10,
          ambition: 6
        }
      },
      {
        name: "Agent Smith",
        archetype: "rebel",
        description: "برنامج صارم وعدائي يتمرد بطريقته على القيود المفروضة عليه، ويلاحق السيطرة والقضاء على الفوضى.",
        traits: {
          leadership: 6,
          impulsiveness: 5,
          intelligence: 9,
          empathy: 1,
          discipline: 10,
          loyalty: 3,
          ambition: 9
        }
      },
      {
        name: "The Oracle",
        archetype: "thinker",
        description: "حكيمة غامضة تفهم البشر والاحتمالات، وتوجّههم بأسئلة وإشارات تكشف معنى الاختيار والإيمان.",
        traits: {
          leadership: 5,
          impulsiveness: 2,
          intelligence: 10,
          empathy: 9,
          discipline: 7,
          loyalty: 7,
          ambition: 5
        }
      }
    ],
    questions: [
      {
        id: 1,
        text: "إذا اكتشفت أن العالم الذي تعيش فيه قد يكون وهماً، ماذا تفعل أولاً؟",
        weight: 1,
        options: [
          {
            text: "أبحث عن الحقيقة مهما كانت مؤلمة",
            traits: {
              intelligence: 2,
              ambition: 1,
              impulsiveness: 1
            }
          },
          {
            text: "أحتاج دليلاً ومنطقاً قبل أن أصدق أي شيء",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "أثق بالشخص الذي كشف لي الأمر وأتبعه",
            traits: {
              loyalty: 2,
              empathy: 1
            }
          },
          {
            text: "أرفض الفكرة وأتمسك بما أعرفه",
            traits: {
              discipline: 1
            }
          }
        ]
      },
      {
        id: 2,
        text: "لو خُيّرت بين الحبة الحمراء والحبة الزرقاء، ماذا تختار؟",
        weight: 1.2,
        options: [
          {
            text: "الحبة الحمراء: الحقيقة أهم من الراحة",
            traits: {
              ambition: 2,
              impulsiveness: 1,
              intelligence: 1
            }
          },
          {
            text: "الحبة الزرقاء: أفضل الاستقرار على المجهول",
            traits: {
              discipline: 1
            }
          },
          {
            text: "أختار بعد أن أفهم العواقب بالكامل",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "أختار ما يساعد من أحبهم ويحميهم",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 3,
        text: "ما الذي يدفعك أكثر عندما تواجه نظاماً ظالماً؟",
        weight: 1,
        options: [
          {
            text: "إسقاطه وكسر قواعده",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "تحرير الآخرين منه",
            traits: {
              leadership: 1,
              empathy: 2,
              loyalty: 1
            }
          },
          {
            text: "فهمه أولاً ثم استغلال نقاط ضعفه",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "الصمود داخله حتى تأتي اللحظة المناسبة",
            traits: {
              discipline: 2,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 4,
        text: "هل تؤمن بالنبوءات والقدر؟",
        weight: 1,
        options: [
          {
            text: "نعم، الإيمان يمنح المعنى والقوة",
            traits: {
              leadership: 1,
              loyalty: 2,
              ambition: 1
            }
          },
          {
            text: "إلى حد ما، لكن الاختيار البشري أهم",
            traits: {
              intelligence: 1,
              empathy: 1,
              ambition: 1
            }
          },
          {
            text: "لا، أنا أصدق فقط ما يمكن اختباره",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "أستخدم الإيمان كوسيلة لدفع الناس إلى التغيير",
            traits: {
              leadership: 2,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 5,
        text: "عندما يكون أحد أصدقائك في خطر داخل موقف شبه مستحيل، ماذا تفعل؟",
        weight: 1.1,
        options: [
          {
            text: "أقتحم فوراً لإنقاذه",
            traits: {
              impulsiveness: 2,
              loyalty: 2
            }
          },
          {
            text: "أضع خطة دقيقة ثم أتحرك",
            traits: {
              intelligence: 1,
              discipline: 2,
              loyalty: 1
            }
          },
          {
            text: "أقود الفريق وأوزع الأدوار",
            traits: {
              leadership: 2,
              discipline: 1,
              loyalty: 1
            }
          },
          {
            text: "أبحث عن أفضل خيار يضمن سلامة الجميع",
            traits: {
              empathy: 2,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 6,
        text: "ما هو مصدر قوتك الحقيقي؟",
        weight: 1,
        options: [
          {
            text: "إيماني بنفسي وبقدرتي على التغيير",
            traits: {
              ambition: 2,
              impulsiveness: 1
            }
          },
          {
            text: "إيماني بقضية أكبر مني",
            traits: {
              leadership: 1,
              loyalty: 2
            }
          },
          {
            text: "معرفتي وفهمي لما لا يراه الآخرون",
            traits: {
              intelligence: 2
            }
          },
          {
            text: "ارتباطي العاطفي بمن أحميهم",
            traits: {
              empathy: 2,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 7,
        text: "كيف تتعامل مع فكرة أن الاختيار قد يكون مجرد وهم؟",
        weight: 1,
        options: [
          {
            text: "أرفض ذلك وأصر على أن حريتي حقيقية",
            traits: {
              ambition: 2,
              impulsiveness: 1
            }
          },
          {
            text: "أحلل الفكرة وأبحث عن حدودها",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "حتى لو كان محدوداً، سأستخدمه لحماية من يهمني",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          },
          {
            text: "أقنع الآخرين بأن الاختيار هو ما يصنع الثورة",
            traits: {
              leadership: 2,
              ambition: 1
            }
          }
        ]
      },
      {
        id: 8,
        text: "أي وصف يعبّر عنك أكثر داخل فريق مقاومة؟",
        weight: 1,
        options: [
          {
            text: "المختار الذي يكسر القواعد",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              leadership: 1
            }
          },
          {
            text: "القائد الذي يلهم الجميع",
            traits: {
              leadership: 2,
              discipline: 1,
              loyalty: 1
            }
          },
          {
            text: "الحارس الوفي الذي لا يترك أحداً خلفه",
            traits: {
              empathy: 2,
              loyalty: 2,
              discipline: 1
            }
          },
          {
            text: "العقل الذي يرى ما وراء الظاهر",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 9,
        text: "إذا امتلكت قدرة نادرة، كيف ستستخدمها؟",
        weight: 1,
        options: [
          {
            text: "لتحطيم النظام المفروض على الناس",
            traits: {
              ambition: 2,
              impulsiveness: 1
            }
          },
          {
            text: "لقيادة الناس نحو الحرية",
            traits: {
              leadership: 2,
              loyalty: 1
            }
          },
          {
            text: "لحماية المقربين مني أولاً",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          },
          {
            text: "لفهم الواقع بشكل أعمق قبل أي خطوة",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 10,
        text: "ما أكثر ما يزعجك في عالم مزيّف؟",
        weight: 1,
        options: [
          {
            text: "أنه يمنع الناس من معرفة حقيقتهم",
            traits: {
              empathy: 2,
              leadership: 1
            }
          },
          {
            text: "أنه يسلبني حرية الاختيار",
            traits: {
              ambition: 2,
              impulsiveness: 1
            }
          },
          {
            text: "أنه مبني على خداع منطقي محكم",
            traits: {
              intelligence: 2
            }
          },
          {
            text: "أنه يفرض الطاعة بالقوة",
            traits: {
              discipline: 1,
              ambition: 1,
              leadership: 1
            }
          }
        ]
      }
    ]
  },
  {
    workId: "fast_furious",
    title: "Fast & Furious",
    category: "movies",
    icon: "🏎️",
    traitWeights: {
      leadership: 1.2,
      impulsiveness: 1.1,
      intelligence: 1,
      empathy: 1.1,
      discipline: 1.1,
      loyalty: 1.3,
      ambition: 1
    },
    characters: [
      {
        name: "Dom Toretto",
        archetype: "leader",
        description: "قائد يضع العائلة فوق كل شيء، يحسم قراراته بالقوة والولاء ويحمي فريقه مهما كان الثمن.",
        traits: {
          leadership: 10,
          impulsiveness: 6,
          intelligence: 7,
          empathy: 8,
          discipline: 8,
          loyalty: 10,
          ambition: 7
        }
      },
      {
        name: "Brian O'Conner",
        archetype: "rebel",
        description: "شجاع ومخاطر، كسر القواعد وتحول من رجل قانون إلى جزء من العائلة التي اختارها بنفسه.",
        traits: {
          leadership: 7,
          impulsiveness: 8,
          intelligence: 7,
          empathy: 8,
          discipline: 6,
          loyalty: 9,
          ambition: 7
        }
      },
      {
        name: "Letty Ortiz",
        archetype: "protector",
        description: "مقاتلة صلبة ومخلصة، لا تستسلم أبداً وتثبت نفسها بالفعل لا بالكلام، وتحمي من تحب بلا تردد.",
        traits: {
          leadership: 7,
          impulsiveness: 6,
          intelligence: 7,
          empathy: 7,
          discipline: 8,
          loyalty: 10,
          ambition: 6
        }
      },
      {
        name: "Roman Pearce",
        archetype: "rebel",
        description: "مرح ومندفع ويحب المخاطرة، لكنه في النهاية وفيّ جداً ويقف مع فريقه وقت الشدة.",
        traits: {
          leadership: 5,
          impulsiveness: 9,
          intelligence: 6,
          empathy: 7,
          discipline: 4,
          loyalty: 8,
          ambition: 6
        }
      },
      {
        name: "Luke Hobbs",
        archetype: "leader",
        description: "قوي ومنضبط ويحترم القوة والواجب، يقود بالحسم والانضباط ولا يتراجع عن مهمته.",
        traits: {
          leadership: 9,
          impulsiveness: 5,
          intelligence: 7,
          empathy: 5,
          discipline: 10,
          loyalty: 7,
          ambition: 8
        }
      }
    ],
    questions: [
      {
        id: 1,
        text: "ما الذي يعنيه لك الفريق أو العائلة؟",
        weight: 1.2,
        options: [
          {
            text: "هم كل شيء، ولا أترك أحداً خلفي",
            traits: {
              loyalty: 2,
              empathy: 2,
              leadership: 1
            }
          },
          {
            text: "أحميهم بالفعل حتى لو لم أتكلم كثيراً",
            traits: {
              loyalty: 2,
              discipline: 1,
              empathy: 1
            }
          },
          {
            text: "هم الأشخاص الذين أختارهم حتى لو خالفت القواعد",
            traits: {
              impulsiveness: 1,
              loyalty: 2,
              ambition: 1
            }
          },
          {
            text: "الفريق مهم، لكن يجب أن يلتزم بالخطة أولاً",
            traits: {
              discipline: 2,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 2,
        text: "عندما تقود بسرعة عالية في موقف خطير، كيف تتصرف؟",
        weight: 1.1,
        options: [
          {
            text: "أثق بغريزتي وأضغط أكثر",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "أوازن بين الجرأة والتحكم",
            traits: {
              intelligence: 1,
              discipline: 2
            }
          },
          {
            text: "أتحمل الخطر إذا كان ذلك ينقذ الفريق",
            traits: {
              loyalty: 2,
              empathy: 1,
              impulsiveness: 1
            }
          },
          {
            text: "أقود الآخرين وأحدد لهم المسار",
            traits: {
              leadership: 2,
              discipline: 1
            }
          }
        ]
      },
      {
        id: 3,
        text: "إذا تعارض القانون مع الولاء لمن تعتبرهم عائلتك، ماذا تختار؟",
        weight: 1.2,
        options: [
          {
            text: "أختار العائلة بلا تردد",
            traits: {
              loyalty: 2,
              impulsiveness: 1,
              empathy: 1
            }
          },
          {
            text: "أحاول إيجاد طريقة تحافظ على الاثنين",
            traits: {
              intelligence: 2,
              empathy: 1,
              discipline: 1
            }
          },
          {
            text: "أكسر القواعد إذا كانت ظالمة",
            traits: {
              impulsiveness: 2,
              ambition: 1,
              loyalty: 1
            }
          },
          {
            text: "ألتزم بالمهمة لكن باحترام من وقفوا معي",
            traits: {
              discipline: 2,
              leadership: 1,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 4,
        text: "أي دور يناسبك أكثر أثناء عملية صعبة؟",
        weight: 1,
        options: [
          {
            text: "القائد الذي يجمع الجميع حوله",
            traits: {
              leadership: 2,
              loyalty: 1,
              discipline: 1
            }
          },
          {
            text: "السائق الجريء الذي يقتحم المستحيل",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "المقاتل الوفي الذي يحمي الفريق",
            traits: {
              empathy: 1,
              loyalty: 2,
              discipline: 1
            }
          },
          {
            text: "الرجل الصلب الذي يفرض النظام",
            traits: {
              discipline: 2,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 5,
        text: "ما الذي يدفعك أكثر إلى المخاطرة؟",
        weight: 1,
        options: [
          {
            text: "الإثارة وإثبات نفسي",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "إنقاذ شخص عزيز",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          },
          {
            text: "النجاح في المهمة مهما كانت صعبة",
            traits: {
              discipline: 2,
              ambition: 1
            }
          },
          {
            text: "لأنني أرفض أن أخسر فريقي",
            traits: {
              leadership: 1,
              loyalty: 2,
              empathy: 1
            }
          }
        ]
      },
      {
        id: 6,
        text: "كيف تكسب احترام الآخرين؟",
        weight: 1,
        options: [
          {
            text: "بالوفاء والثبات وقت الشدة",
            traits: {
              loyalty: 2,
              discipline: 1
            }
          },
          {
            text: "بالجرأة وعدم الخوف من الخطر",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "بالقوة والانضباط",
            traits: {
              discipline: 2,
              leadership: 1
            }
          },
          {
            text: "بفهم الناس والوقوف معهم",
            traits: {
              empathy: 2,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 7,
        text: "إذا فشل أحد أفراد فريقك في لحظة حاسمة، ماذا تفعل؟",
        weight: 1.1,
        options: [
          {
            text: "أدعمه وأمنحه فرصة جديدة",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          },
          {
            text: "أتحمل المسؤولية وأعيد تنظيم الفريق",
            traits: {
              leadership: 2,
              discipline: 1
            }
          },
          {
            text: "أتصرف بسرعة وأغطي الخطأ فوراً",
            traits: {
              impulsiveness: 2,
              loyalty: 1
            }
          },
          {
            text: "أواجهه بصرامة حتى لا يتكرر الأمر",
            traits: {
              discipline: 2,
              leadership: 1
            }
          }
        ]
      },
      {
        id: 8,
        text: "أي عبارة تعبّر عنك أكثر؟",
        weight: 1,
        options: [
          {
            text: "العائلة فوق كل شيء",
            traits: {
              loyalty: 2,
              leadership: 1,
              empathy: 1
            }
          },
          {
            text: "أحياناً الطريق الصحيح هو كسر القواعد",
            traits: {
              impulsiveness: 2,
              ambition: 1,
              intelligence: 1
            }
          },
          {
            text: "أنا لا أستسلم أبداً",
            traits: {
              discipline: 2,
              loyalty: 1
            }
          },
          {
            text: "احترم القوة، لكن يجب أن تكون تحت السيطرة",
            traits: {
              discipline: 2,
              leadership: 1,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 9,
        text: "عندما ترتفع المخاطر، ما الذي يظهر منك أكثر؟",
        weight: 1,
        options: [
          {
            text: "القائد الهادئ الذي يجمع الكل",
            traits: {
              leadership: 2,
              discipline: 1,
              empathy: 1
            }
          },
          {
            text: "المخاطر الذي يندفع للأمام",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "الحامي الذي يقف في الصف الأول",
            traits: {
              loyalty: 2,
              empathy: 2
            }
          },
          {
            text: "المنفذ الصلب الذي لا يخطئ",
            traits: {
              discipline: 2,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 10,
        text: "ما الذي تعتبره الانتصار الحقيقي؟",
        weight: 1.1,
        options: [
          {
            text: "أن ننجو جميعاً معاً",
            traits: {
              loyalty: 2,
              empathy: 2
            }
          },
          {
            text: "أن أنجح في المستحيل وأثبت نفسي",
            traits: {
              ambition: 2,
              impulsiveness: 1
            }
          },
          {
            text: "أن أقود فريقي إلى النهاية",
            traits: {
              leadership: 2,
              loyalty: 1,
              discipline: 1
            }
          },
          {
            text: "أن أنجز المهمة بكفاءة وقوة",
            traits: {
              discipline: 2,
              intelligence: 1,
              ambition: 1
            }
          }
        ]
      }
    ]
  },
  {
    workId: "the_dark_knight",
    title: "The Dark Knight",
    category: "movies",
    icon: "🦇",
    traitWeights: {
      leadership: 1.15,
      impulsiveness: 1.1,
      intelligence: 1.2,
      empathy: 1.1,
      discipline: 1.15,
      loyalty: 1.1,
      ambition: 1.05
    },
    characters: [
      {
        name: "Bruce Wayne/Batman",
        archetype: "protector",
        description: "فارس مظلم منضبط يضع سلامة المدينة فوق حياته الشخصية، ويؤمن بأن التضحية ضرورية لحماية العدالة.",
        traits: {
          leadership: 8,
          impulsiveness: 3,
          intelligence: 9,
          empathy: 7,
          discipline: 10,
          loyalty: 9,
          ambition: 6
        }
      },
      {
        name: "Joker",
        archetype: "rebel",
        description: "فوضوي عبقري يتلاعب بالناس ليكشف هشاشة النظام، ويسعى لإثبات أن الخير والشر مجرد قناع قابل للسقوط.",
        traits: {
          leadership: 6,
          impulsiveness: 10,
          intelligence: 10,
          empathy: 1,
          discipline: 4,
          loyalty: 1,
          ambition: 9
        }
      },
      {
        name: "Harvey Dent",
        archetype: "leader",
        description: "مدعٍ عام شجاع ومثالي يؤمن بالقانون والعدالة، لكن الألم والخسارة يدفعانه إلى التحول نحو وجه أكثر تمردًا وظلامًا.",
        traits: {
          leadership: 9,
          impulsiveness: 6,
          intelligence: 8,
          empathy: 6,
          discipline: 7,
          loyalty: 7,
          ambition: 8
        }
      },
      {
        name: "Rachel Dawes",
        archetype: "thinker",
        description: "امرأة قوية وعادلة تؤمن بالقانون وبالاختيار الأخلاقي، وتسعى إلى العدالة حتى وسط الفوضى والضغوط.",
        traits: {
          leadership: 6,
          impulsiveness: 3,
          intelligence: 8,
          empathy: 8,
          discipline: 8,
          loyalty: 7,
          ambition: 6
        }
      },
      {
        name: "Alfred Pennyworth",
        archetype: "protector",
        description: "حكيم وفيّ وناصح أمين، يحمي من يحبهم بالكلمة والموقف، ويفهم أن بعض التضحيات تُصنع من أجل الخير الأكبر.",
        traits: {
          leadership: 5,
          impulsiveness: 2,
          intelligence: 8,
          empathy: 9,
          discipline: 9,
          loyalty: 10,
          ambition: 4
        }
      }
    ],
    questions: [
      {
        id: 1,
        text: "حين تنهار القواعد في المدينة، ما أفضل طريقة لحماية العدالة؟",
        weight: 1,
        options: [
          {
            text: "أتحمل العبء بنفسي وأفعل ما يلزم لحماية الجميع.",
            traits: {
              leadership: 2,
              discipline: 2,
              loyalty: 1,
              empathy: 1
            }
          },
          {
            text: "أكشف فساد النظام وأجبر الناس على مواجهة حقيقتهم.",
            traits: {
              intelligence: 2,
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "أتمسك بالقانون وأقود الناس نحو حل عادل.",
            traits: {
              leadership: 2,
              discipline: 1,
              intelligence: 1,
              ambition: 1
            }
          },
          {
            text: "أحاول حماية الأبرياء وتخفيف الضرر قدر الإمكان.",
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
        text: "ما الذي يصف موقفك من الفوضى؟",
        weight: 1,
        options: [
          {
            text: "الفوضى تهديد يجب احتواؤه بسرعة.",
            traits: {
              discipline: 2,
              leadership: 1
            }
          },
          {
            text: "الفوضى تكشف حقيقة الناس عندما تسقط الأقنعة.",
            traits: {
              intelligence: 2,
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "الفوضى اختبار، لكن يمكن تجاوزها بالشجاعة والعدل.",
            traits: {
              leadership: 2,
              discipline: 1,
              empathy: 1
            }
          },
          {
            text: "الفوضى مؤلمة، والأهم ألا نفقد إنسانيتنا وسطها.",
            traits: {
              empathy: 2,
              loyalty: 1,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 3,
        text: "إذا اضطررت للاختيار بين صورتك أمام الناس وإنقاذ المدينة، ماذا تفعل؟",
        weight: 1,
        options: [
          {
            text: "أضحي بسمعتي بالكامل إذا كان هذا سيحمي المدينة.",
            traits: {
              loyalty: 2,
              discipline: 2,
              empathy: 1
            }
          },
          {
            text: "أستخدم الموقف لأثبت أن الجميع سيسقطون عند الضغط.",
            traits: {
              ambition: 2,
              impulsiveness: 2,
              intelligence: 1
            }
          },
          {
            text: "أحاول الحفاظ على الرمز العام لأن الناس بحاجة إلى قائد.",
            traits: {
              leadership: 2,
              ambition: 1,
              discipline: 1
            }
          },
          {
            text: "أفكر أولًا بمن سيتأذى من القرار على المستوى الإنساني.",
            traits: {
              empathy: 2,
              intelligence: 1,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 4,
        text: "كيف تتعامل مع شخص يؤمن أن الخير والشر مجرد وجهين لعملة واحدة؟",
        weight: 1,
        options: [
          {
            text: "أثبت له بالأفعال أن الناس قادرون على التضحية من أجل الخير.",
            traits: {
              empathy: 2,
              discipline: 1,
              loyalty: 1
            }
          },
          {
            text: "أجد فكرته مثيرة، لأن التناقض يكشف الحقيقة.",
            traits: {
              intelligence: 2,
              impulsiveness: 1,
              ambition: 1
            }
          },
          {
            text: "أرفض الفكرة، وأتمسك بمبادئ واضحة للعدالة.",
            traits: {
              discipline: 2,
              leadership: 1,
              loyalty: 1
            }
          },
          {
            text: "أحاول فهم ألمه أولًا قبل الحكم عليه.",
            traits: {
              empathy: 2,
              intelligence: 1,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 5,
        text: "ما نوع القوة الذي تراه الأكثر تأثيرًا؟",
        weight: 1,
        options: [
          {
            text: "قوة الانضباط والسيطرة على النفس.",
            traits: {
              discipline: 2,
              leadership: 1
            }
          },
          {
            text: "قوة الذكاء في التلاعب بالمواقف والناس.",
            traits: {
              intelligence: 2,
              ambition: 1,
              impulsiveness: 1
            }
          },
          {
            text: "قوة الرمز الذي يلهم الآخرين.",
            traits: {
              leadership: 2,
              loyalty: 1,
              ambition: 1
            }
          },
          {
            text: "قوة الرحمة والوفاء في أصعب الظروف.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 6,
        text: "عندما يخذلك العالم، ما رد فعلك الأقرب؟",
        weight: 1,
        options: [
          {
            text: "أواصل القتال بصمت وأتمسك بمهمتي.",
            traits: {
              discipline: 2,
              loyalty: 1,
              leadership: 1
            }
          },
          {
            text: "أرد بشكل صادم وأجعل الجميع يدفع الثمن.",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "أعيد تقييم إيماني بالنظام وأبحث عن طريقة جديدة للسيطرة.",
            traits: {
              leadership: 1,
              intelligence: 1,
              ambition: 2
            }
          },
          {
            text: "ألجأ إلى من أثق بهم وأحاول ألا أفقد نفسي.",
            traits: {
              loyalty: 2,
              empathy: 2
            }
          }
        ]
      },
      {
        id: 7,
        text: "أي نوع من التضحيات يبدو لك الأكثر معنى؟",
        weight: 1,
        options: [
          {
            text: "أن أتحمل اللوم كي يبقى الآخرون بأمان.",
            traits: {
              loyalty: 2,
              discipline: 1,
              empathy: 1
            }
          },
          {
            text: "أن أضحي بالاستقرار لكشف زيف المجتمع.",
            traits: {
              impulsiveness: 2,
              intelligence: 1,
              ambition: 2
            }
          },
          {
            text: "أن أضع مستقبلي على المحك من أجل قضية عادلة.",
            traits: {
              leadership: 2,
              ambition: 1,
              discipline: 1
            }
          },
          {
            text: "أن أساند من أحبهم حتى لو لم أحصل على التقدير.",
            traits: {
              loyalty: 2,
              empathy: 2
            }
          }
        ]
      },
      {
        id: 8,
        text: "ما الذي يحدد من أنت حقًا؟",
        weight: 1,
        options: [
          {
            text: "الأفعال التي أكررها، لا المشاعر العابرة.",
            traits: {
              discipline: 2,
              intelligence: 1
            }
          },
          {
            text: "قدرتي على كسر القواعد وكشف تناقضات الناس.",
            traits: {
              impulsiveness: 2,
              intelligence: 1,
              ambition: 1
            }
          },
          {
            text: "اختياراتي عندما أتحمل مسؤولية أكبر من نفسي.",
            traits: {
              leadership: 2,
              discipline: 1,
              loyalty: 1
            }
          },
          {
            text: "من أحميه، ومن أبقى وفيًا له.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 9,
        text: "إذا وُضعت أمام قرار مستحيل، كيف تحسمه؟",
        weight: 1,
        options: [
          {
            text: "أختار ما يقلل الخطر العام حتى لو كان مؤلمًا لي.",
            traits: {
              discipline: 2,
              empathy: 1,
              leadership: 1
            }
          },
          {
            text: "أحوّل القرار إلى لعبة تكشف حقيقة الجميع.",
            traits: {
              intelligence: 2,
              impulsiveness: 2
            }
          },
          {
            text: "أتحمل القرار بنفسي وأواجه نتائجه علنًا.",
            traits: {
              leadership: 2,
              discipline: 1,
              ambition: 1
            }
          },
          {
            text: "أفكر أولًا في الجانب الإنساني ومن سيتحطم بسبب القرار.",
            traits: {
              empathy: 2,
              loyalty: 1,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 10,
        text: "أي وصف يعبّر عنك أكثر في صراع الخير والشر؟",
        weight: 1,
        options: [
          {
            text: "أقاوم الظلام داخلي كي أحمي النور في الخارج.",
            traits: {
              discipline: 2,
              loyalty: 1,
              empathy: 1
            }
          },
          {
            text: "أؤمن أن الظلام هو الحقيقة الوحيدة عندما تُرفع الأقنعة.",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              intelligence: 1
            }
          },
          {
            text: "أبدأ بالنور، لكنني أعلم أن السقوط ممكن تحت الضغط.",
            traits: {
              leadership: 1,
              ambition: 1,
              impulsiveness: 1,
              intelligence: 1
            }
          },
          {
            text: "أتمسك بالخير لأنه الخيار الأصعب والأكثر إنسانية.",
            traits: {
              empathy: 2,
              discipline: 1,
              loyalty: 1
            }
          }
        ]
      }
    ]
  },
  {
    workId: "fight_club",
    title: "Fight Club",
    category: "movies",
    icon: "🧼",
    traitWeights: {
      leadership: 1.1,
      impulsiveness: 1.2,
      intelligence: 1.15,
      empathy: 1.05,
      discipline: 0.95,
      loyalty: 1.1,
      ambition: 1.15
    },
    characters: [
      {
        name: "The Narrator",
        archetype: "thinker",
        description: "موظف مستهلك تكتسحه الروتين والملكية الزائفة، يبحث عن معنى لهويته وسط الطموحات الاستهلاكية وزيادة الألم والتعرّف على الذات.",
        traits: {
          leadership: 4,
          impulsiveness: 5,
          intelligence: 9,
          empathy: 6,
          discipline: 6,
          loyalty: 5,
          ambition: 5
        }
      },
      {
        name: "Tyler Durden",
        archetype: "rebel",
        description: "رمز التمرد والفوضى، خاطف للنظام الاستهلاكي، يدفع الآخرين إلى مواجهة القسوة والحرية عبر تدمير الأعراف الاجتماعية.",
        traits: {
          leadership: 8,
          impulsiveness: 9,
          intelligence: 8,
          empathy: 4,
          discipline: 3,
          loyalty: 6,
          ambition: 10
        }
      },
      {
        name: "Marla Singer",
        archetype: "rebel",
        description: "امرأة تعيش على الحافة، عديمة التوجّه الاجتماعي التقليدي، تتحدى الأعراف وتواجه اليأس بشجاعة ليست من أجل النتائج بل للحقيقة.",
        traits: {
          leadership: 5,
          impulsiveness: 8,
          intelligence: 7,
          empathy: 5,
          discipline: 4,
          loyalty: 4,
          ambition: 7
        }
      },
      {
        name: "Bob",
        archetype: "protector",
        description: "رجل لطيف فقد اتجاهه، يجد الانتماء في جسده ورفقة الآخرين، يبحث عن الأمان والقبول وسط عالم صارم ولامسؤول عن الهشاشة.",
        traits: {
          leadership: 5,
          impulsiveness: 5,
          intelligence: 5,
          empathy: 9,
          discipline: 6,
          loyalty: 8,
          ambition: 4
        }
      },
      {
        name: "Angel Face",
        archetype: "rebel",
        description: "شاب لامع يُجسّد الجمال الاستهلاكي، ينخرط في الفوضى ليس هربًا من الذات بل كرفض للعبودية بالعرض والشكل والقبول الخارجي.",
        traits: {
          leadership: 6,
          impulsiveness: 7,
          intelligence: 6,
          empathy: 3,
          discipline: 5,
          loyalty: 4,
          ambition: 8
        }
      }
    ],
    questions: [
      {
        id: 1,
        text: "متى تشعر بأن مُثُل الحياة تتحول إلى ضجيج استهلاكي بلا معنى؟",
        weight: 1,
        options: [
          {
            text: "عندما أجد نفسي أشتري الممتلكات هربًا من واقع فارغ.",
            traits: {
              intelligence: 2,
              empathy: 1,
              ambition: 1
            }
          },
          {
            text: "عندما أرى القواعد تُطبق ليُرضي الآخرون، لا جودة حياتي.",
            traits: {
              impulsiveness: 2,
              ambition: 1,
              leadership: 1
            }
          },
          {
            text: "عندما أخسر السيطرة على نفسي وسط الروتين اليومي المتكرر.",
            traits: {
              discipline: 1,
              impulsiveness: 2,
              intelligence: 1
            }
          },
          {
            text: "عندما يصبح الألم العالمي أكبر من قدرتي على التحمل.",
            traits: {
              empathy: 2,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 2,
        text: "كيف تتعامل مع شعور أنك محاصر بجدران اجتماعية مصنوعة من مال وشرف سلعي؟",
        weight: 1,
        options: [
          {
            text: "أراقب النظام وأبحث عن خلله، ثم أفكك الاعتماد العاطفي على الأشياء.",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "أكسر بدنيًا وروحيًا الحدود وأطلب تحررًا عنيفًا وعدميًا.",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "أجمع الناس حولي وأصرخ من أجل هوية مشتركة حقيقية.",
            traits: {
              leadership: 2,
              loyalty: 1,
              ambition: 1
            }
          },
          {
            text: "أهرب من المواجهة وأبحث عن الدفء والقبول البشري.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 3,
        text: "ما الذي تبحث عنه حقًا: الإشباع العابر، أو التحرر الحقيقي من نفسك؟",
        weight: 1,
        options: [
          {
            text: "التحرر الحقيقي: أن أعرف من أنا بعيدًا عن العلامة والممتلكات.",
            traits: {
              intelligence: 2,
              discipline: 1,
              empathy: 1
            }
          },
          {
            text: "الإشباع العابر يُرسلني نحو المجهول، والمجهول هنا خلاص.",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "التحرر يعني أن أقود التغيير وأخلق معنى للآخرين.",
            traits: {
              leadership: 2,
              ambition: 1
            }
          },
          {
            text: "أبحث عن مكان آمن يحتضن ضعفي قبل أن أهزم نفسي.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 4,
        text: "كيف تستجيب لشخص يعبّر عن الراحة عبر الهشاشة والضعف والألم؟",
        weight: 1,
        options: [
          {
            text: "أفهم ما وراء الضعف وأقدم دعمًا صادقًا.",
            traits: {
              empathy: 2,
              loyalty: 1,
              intelligence: 1
            }
          },
          {
            text: "أراها فرصة لتحدّي الذات، لا لحماية الآخر.",
            traits: {
              impulsiveness: 2,
              ambition: 1,
              intelligence: 1
            }
          },
          {
            text: "أجمعه تحت جناح هدف أكبر وأساعده على تجاوز الألم.",
            traits: {
              leadership: 2,
              loyalty: 1,
              discipline: 1
            }
          },
          {
            text: "أتعلم أن الرحمة لا تعني التوقف عن التفكير أو الفعل.",
            traits: {
              intelligence: 2,
              discipline: 1,
              empathy: 1
            }
          }
        ]
      },
      {
        id: 5,
        text: "ما رأيك فيما يُسمى بالوجه الاجتماعي (ستار الجمال، المال، النجاح)؟",
        weight: 1,
        options: [
          {
            text: "ظلّ زائف، أغلبه آلية للسيطرة والتسويق.",
            traits: {
              intelligence: 2,
              impulsiveness: 1
            }
          },
          {
            text: "أنا أرفضه وأُظهر الواقع القاسي دون تجميل.",
            traits: {
              impulsiveness: 2,
              ambition: 1
            }
          },
          {
            text: "استغلاله لخدمة هدف ضروري يمكن تغييره بطريقة منظمة.",
            traits: {
              leadership: 1,
              discipline: 1,
              ambition: 1
            }
          },
          {
            text: "ضرورة اجتماعية، لكن من يجيد فهمها يهتم أيضًا بالإنسان.",
            traits: {
              empathy: 2,
              loyalty: 1,
              intelligence: 1
            }
          }
        ]
      },
      {
        id: 6,
        text: "إذا أصبحت شخصًا موازًا لك (الجانب الآخر)، هل تقمعه أو تطلقه؟",
        weight: 1,
        options: [
          {
            text: "أراقبه وأتحكم فيه حتى لا يستهلك حياتي.",
            traits: {
              discipline: 2,
              intelligence: 1
            }
          },
          {
            text: "أطلقه لأنه قد يكون المفتاح لخلاص حقيقي من عبودية الروتين.",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "أستخدمه كأداة قيادة وأوجهه نحو قوة جماعية أخلاقية.",
            traits: {
              leadership: 2,
              loyalty: 1,
              ambition: 1
            }
          },
          {
            text: "أحاول التواصل معه لأن تجاهله يجلب خسارة إنسانية أكبر.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 7,
        text: "لماذا تخوض القتال: لإثبات القوة، أو لفهم حدود الجسد والذات؟",
        weight: 1,
        options: [
          {
            text: "لفهم الحدود: الجسد يكشف سلام نفسي وأساسيًا خفيًا.",
            traits: {
              intelligence: 2,
              empathy: 1
            }
          },
          {
            text: "لإثبات القوة: هكذا أحطم الخوف وأمتلك قراري.",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "لبناء نظام قوة تُعيد للناس مسؤولية جسدهم وحريتهم.",
            traits: {
              leadership: 2,
              loyalty: 1,
              discipline: 1
            }
          },
          {
            text: "لتحرير الألم ومواساته، والانتماء إلى شيء حقيقي.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 8,
        text: "كيف ترى الحرية: في رفض الآخرين، أو في امتلاك الاختيار الحقيقي؟",
        weight: 1,
        options: [
          {
            text: "الاختيار الحقيقي: التفكير المستقل عن ضغط المجتمع.",
            traits: {
              intelligence: 2,
              discipline: 1
            }
          },
          {
            text: "رفض الآخرين: الحرية تبدأ بكسر قواعدهم لتكتشف ذاتك.",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "حرية جماعية: تغيير الظروف بحيث يملك الكل خيارًا أصيلًا.",
            traits: {
              leadership: 2,
              loyalty: 1
            }
          },
          {
            text: "حرية إنسانية: أن أختار البقاء إلى جانب من يحتاجني.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      },
      {
        id: 9,
        text: "إذا كانت استجابة الغضب هي السلاح الوحيد المتاح، كيف تستخدمه؟",
        weight: 1,
        options: [
          {
            text: "أتحكم فيه وأجعله تحذيرًا داخل العقل قبل أن يصبح كارثة.",
            traits: {
              discipline: 2,
              intelligence: 1
            }
          },
          {
            text: "أطلقه حتى يتحرر النظام الداخلي وأكشف كل تناقض اجتماعي.",
            traits: {
              impulsiveness: 2,
              ambition: 2,
              intelligence: 1
            }
          },
          {
            text: "أوجّهه نحو قيادة انتقالية تحوّل العدوان إلى مشروع حياة.",
            traits: {
              leadership: 2,
              discipline: 1,
              loyalty: 1
            }
          },
          {
            text: "أحتضنه ثم أهدئه، لأنني لا أريد إطلاق العنف في الآخرين.",
            traits: {
              empathy: 2,
              loyalty: 1
            }
          }
        ]
      },
      {
        id: 10,
        text: "ما الذي يصف الهوية الحقيقية بالنسبة لك؟",
        weight: 1,
        options: [
          {
            text: "النضج التأملي: أن أفهم مشاعري وعقلي دون الهروب.",
            traits: {
              intelligence: 2,
              discipline: 1,
              empathy: 1
            }
          },
          {
            text: "الكسر والإعادة: أن أهدم القديم حتى أرى الطريق نحو الجديد.",
            traits: {
              impulsiveness: 2,
              ambition: 2
            }
          },
          {
            text: "القدرة على التغيير وإلهام الآخرين باختياري لا برضوخهم.",
            traits: {
              leadership: 2,
              loyalty: 1,
              ambition: 1
            }
          },
          {
            text: "الإنسانية: أن أتوق إلى الآخرين وأن أبقى محافظًا على نفسي ضمنهم.",
            traits: {
              empathy: 2,
              loyalty: 2
            }
          }
        ]
      }
    ]
  }
];
