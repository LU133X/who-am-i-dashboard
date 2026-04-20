import type { HarryPotterWorkData } from "../engine/HarryPotterEngine";

export const harryPotterWork: HarryPotterWorkData = {
  workId: "harry_potter",
  title: "Harry Potter",
  category: "movies",
  icon: "⚡",
  traitWeights: {
    leadership: 1.1,
    impulsiveness: 1.05,
    intelligence: 1.2,
    empathy: 1.05,
    discipline: 1.1,
    loyalty: 1.2,
    ambition: 1.15
  },
  characters: [
    {
      name: "Gryffindor",
      archetype: "rebel",
      description: "بيت الشجاعة والجرأة. تميل إلى المبادرة، مواجهة الخطر، واتباع قلبك حتى عندما يتطلب الأمر كسر القواعد من أجل ما تراه صحيحًا.",
      traits: {
        leadership: 8,
        impulsiveness: 9,
        intelligence: 6,
        empathy: 7,
        discipline: 6,
        loyalty: 8,
        ambition: 7
      },
      image: "/images/movies/harry-potter/gryffindor.jpg"
    },
    {
      name: "Slytherin",
      archetype: "rebel",
      description: "بيت الطموح والمكر. تعرف كيف تصل إلى أهدافك بذكاء، وتؤمن بأن القيادة والدهاء والمرونة أدوات ضرورية للنجاح.",
      traits: {
        leadership: 8,
        impulsiveness: 5,
        intelligence: 8,
        empathy: 4,
        discipline: 7,
        loyalty: 5,
        ambition: 10
      },
      image: "/images/movies/harry-potter/slytherin.jpg"
    },
    {
      name: "Ravenclaw",
      archetype: "thinker",
      description: "بيت الحكمة والمعرفة. تنجذب إلى الفهم العميق، الإبداع، والأسئلة الصعبة، وتفضل العقل والتحليل على الاندفاع.",
      traits: {
        leadership: 5,
        impulsiveness: 3,
        intelligence: 10,
        empathy: 6,
        discipline: 8,
        loyalty: 6,
        ambition: 7
      },
      image: "/images/movies/harry-potter/ravenclaw.jpg"
    },
    {
      name: "Hufflepuff",
      archetype: "protector",
      description: "بيت الوفاء والعدل. تؤمن بالعمل الجاد والصدق، وتضع الثقة والإنصاف وحماية الآخرين في قلب اختياراتك.",
      traits: {
        leadership: 5,
        impulsiveness: 3,
        intelligence: 6,
        empathy: 8,
        discipline: 8,
        loyalty: 10,
        ambition: 5
      },
      image: "/images/movies/harry-potter/hufflepuff.jpg"
    }
  ],
  questions: [
    {
      id: 1,
      text: "أي صفة سحرية تراها الأهم في الساحر الحقيقي؟",
      weight: 1,
      options: [
        {
          text: "الشجاعة في مواجهة الخطر مهما كان الثمن.",
          traits: {
            leadership: 1,
            impulsiveness: 2,
            loyalty: 1
          }
        },
        {
          text: "الطموح والقدرة على شق الطريق نحو القمة.",
          traits: {
            ambition: 2,
            leadership: 1,
            intelligence: 1
          }
        },
        {
          text: "الذكاء والفضول لفهم كل أسرار السحر.",
          traits: {
            intelligence: 2,
            discipline: 1
          }
        },
        {
          text: "الوفاء والإنصاف والوقوف مع الآخرين.",
          traits: {
            loyalty: 2,
            empathy: 2
          }
        }
      ]
    },
    {
      id: 2,
      text: "إذا وجدت كتابًا سحريًا خطيرًا في المكتبة، ماذا تفعل؟",
      weight: 1,
      options: [
        {
          text: "أستخدمه فورًا إذا كان سيساعدني في موقف مهم.",
          traits: {
            impulsiveness: 2,
            leadership: 1,
            ambition: 1
          }
        },
        {
          text: "أحتفظ به سرًا لأنه قد يمنحني أفضلية كبيرة.",
          traits: {
            ambition: 2,
            intelligence: 1,
            discipline: 1
          }
        },
        {
          text: "أدرسه بحذر شديد قبل اتخاذ أي قرار.",
          traits: {
            intelligence: 2,
            discipline: 2
          }
        },
        {
          text: "أبلغ عنه إذا كان قد يؤذي أحدًا.",
          traits: {
            loyalty: 2,
            empathy: 1,
            discipline: 1
          }
        }
      ]
    },
    {
      id: 3,
      text: "كيف تتصرف إذا تعرض أحد أصدقائك للظلم في هوغوارتس؟",
      weight: 1,
      options: [
        {
          text: "أواجه المسؤول مباشرة دون تردد.",
          traits: {
            impulsiveness: 2,
            loyalty: 1,
            leadership: 1
          }
        },
        {
          text: "أبحث عن طريقة ذكية تعيد التوازن لمصلحتي ومصلحته.",
          traits: {
            ambition: 1,
            intelligence: 2,
            leadership: 1
          }
        },
        {
          text: "أجمع الأدلة وأفهم الموقف قبل التحرك.",
          traits: {
            intelligence: 2,
            discipline: 1,
            empathy: 1
          }
        },
        {
          text: "أقف بجانبه وأدعمه حتى لو لم أستطع تغيير كل شيء.",
          traits: {
            loyalty: 2,
            empathy: 2
          }
        }
      ]
    },
    {
      id: 4,
      text: "أي مادة دراسية في هوغوارتس تجذبك أكثر؟",
      weight: 1,
      options: [
        {
          text: "الدفاع ضد الفنون المظلمة.",
          traits: {
            leadership: 1,
            impulsiveness: 2,
            discipline: 1
          }
        },
        {
          text: "الجرعات، لأنها تحتاج دقة وتمنح قوة خفية.",
          traits: {
            ambition: 1,
            intelligence: 1,
            discipline: 2
          }
        },
        {
          text: "التعاويذ أو التحول، لفهم آليات السحر بعمق.",
          traits: {
            intelligence: 2,
            discipline: 1
          }
        },
        {
          text: "رعاية الكائنات السحرية.",
          traits: {
            empathy: 2,
            loyalty: 1,
            discipline: 1
          }
        }
      ]
    },
    {
      id: 5,
      text: "ما موقفك من القواعد في العالم السحري؟",
      weight: 1,
      options: [
        {
          text: "أكسرها إذا كان ذلك من أجل قضية عادلة.",
          traits: {
            impulsiveness: 2,
            leadership: 1,
            loyalty: 1
          }
        },
        {
          text: "أستغل ثغراتها لصالح هدفي.",
          traits: {
            ambition: 2,
            intelligence: 1,
            discipline: 1
          }
        },
        {
          text: "أحترمها غالبًا لأنها تحفظ النظام والمعرفة.",
          traits: {
            discipline: 2,
            intelligence: 1
          }
        },
        {
          text: "ألتزم بها لأنها تحمي الجميع.",
          traits: {
            loyalty: 2,
            discipline: 1,
            empathy: 1
          }
        }
      ]
    },
    {
      id: 6,
      text: "إذا خُيّرت بين المجد الشخصي ومساعدة الفريق، ماذا تختار؟",
      weight: 1,
      options: [
        {
          text: "أساعد الفريق، لكنني أحب أن أكون في الصف الأول.",
          traits: {
            leadership: 2,
            loyalty: 1,
            impulsiveness: 1
          }
        },
        {
          text: "المجد الشخصي، لأن النجاح يمنحني القوة لأحقق المزيد.",
          traits: {
            ambition: 2,
            leadership: 1
          }
        },
        {
          text: "أختار ما هو الأكثر منطقية وفعالية للموقف.",
          traits: {
            intelligence: 2,
            discipline: 1
          }
        },
        {
          text: "مساعدة الفريق دائمًا.",
          traits: {
            loyalty: 2,
            empathy: 2
          }
        }
      ]
    },
    {
      id: 7,
      text: "أي نوع من التحديات السحرية يحمسك أكثر؟",
      weight: 1,
      options: [
        {
          text: "مواجهة مباشرة تتطلب جرأة ورد فعل سريع.",
          traits: {
            impulsiveness: 2,
            leadership: 1
          }
        },
        {
          text: "منافسة تتيح لي إثبات تفوقي وتحقيق الفوز.",
          traits: {
            ambition: 2,
            leadership: 1,
            discipline: 1
          }
        },
        {
          text: "لغز سحري معقد يحتاج إلى تحليل وإبداع.",
          traits: {
            intelligence: 2,
            discipline: 1
          }
        },
        {
          text: "مهمة جماعية تتطلب الثقة والتعاون.",
          traits: {
            loyalty: 2,
            empathy: 1,
            discipline: 1
          }
        }
      ]
    },
    {
      id: 8,
      text: "أي تعويذة أو قدرة تفضّل إتقانها أكثر؟",
      weight: 1,
      options: [
        {
          text: "تعويذة قوية تحميني وتساعدني في المواجهات الخطرة.",
          traits: {
            leadership: 1,
            impulsiveness: 2,
            discipline: 1
          }
        },
        {
          text: "تعويذة تمنحني التفوق وتفتح أمامي فرصًا أكبر.",
          traits: {
            ambition: 2,
            intelligence: 1
          }
        },
        {
          text: "قدرة نادرة تتطلب فهمًا عميقًا للسحر.",
          traits: {
            intelligence: 2,
            discipline: 1,
            ambition: 1
          }
        },
        {
          text: "تعويذة دفاعية أو علاجية لحماية الآخرين.",
          traits: {
            empathy: 2,
            loyalty: 2
          }
        }
      ]
    },
    {
      id: 9,
      text: "كيف تريد أن يتذكرك الناس في هوغوارتس؟",
      weight: 1,
      options: [
        {
          text: "شخص شجاع لا يتراجع أمام الخطر.",
          traits: {
            leadership: 1,
            impulsiveness: 2,
            loyalty: 1
          }
        },
        {
          text: "شخص طموح يعرف كيف يصل إلى ما يريد.",
          traits: {
            ambition: 2,
            leadership: 1,
            intelligence: 1
          }
        },
        {
          text: "شخص لامع في الفكر والمعرفة.",
          traits: {
            intelligence: 2,
            discipline: 1
          }
        },
        {
          text: "شخص يمكن الوثوق به دائمًا.",
          traits: {
            loyalty: 2,
            empathy: 2
          }
        }
      ]
    }
  ]
};