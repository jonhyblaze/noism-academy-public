import contactData from "./contact-data"
import validationErrors from "./validationErrors"
import {
  homepageImg,
  workshopsImg,
} from "./images"

export const en = {
  button: {
    states: {
      upcoming: "Comming Soon",
      active: "Learn More",
      finished: "Event Ended"
    },
    book: "Book Now",
    applynow: "Apply Now",
    apply: "Apply"
  },
  labels: {
    workshops: "Group classes",
    masterclass: "1:1 Masterclasses",
    courses: "Online courses"
  },
  header: {
    nav: {
      homepage: "homepage",
      academy: "academy",
      contact: "contact",
      courses: "online courses",
      workshops: "group classes",
      masterclass: "1:1 Masterclass",
      support: "support",
      join: "join"
    },
    button: "join"
  },
  footer: {
    nav: {
      homepage: "Homepage",
      academy: "Academy",
      workshops: "Group Classes",
      courses: "Online Courses",
      masterclass: "1:1 Masterclass",
      dashboard: "Dashboard",
      support: "Support",
      contact: "Contact",
      terms: "Terms & Conditions",
      signin: "Sign In"
    },
    links: {
      contact: "Contact us",
      follow: "Follow us"
    }
  },
  contactLink: {
    title: "Still have questions?",
    body: "We're here to help! Reach out to us for any additional information or assistance you may need.",
    button: "Contact us"
  },
  teacher: {
    label: "Experienced",
    title: "Meet our Teacher",
    bio: "Angelina, our expert instructor with 13 years of experience in hair braiding. Influenced by diverse cultures, especially Gambian, she has a deep passion for intricate hairstyles. Angelenes holistic approach to hair care makes her an ideal guide for mastering braiding on any hair type. Join her to elevate your skills!"
  },

  // ?<<<...HOMEPAGE PAGE...>>> //

  homepage: {
    hero: {
      title: "Hair Artistry Online Courses",
      subtitle: "Learn skills that gain you recognition and keep your clients loyal for years.",
      buttons: {
        courses: "Online Courses",
        workshops: "Group Classes"
      }
    },
    welcome: {
      title: "Welcome to NOISM Academy",
      subtitle:
        "Join me on a journey into hair artistry. This is an academy unlike anything you've seen so far online. Im happy to have you on board and learn with me."
    },
    noismway: {
      title: "The NOISM Way",
      body: [
        "I created NOISM Academy to share my methods, developed over 20 years in braiding and extensions. Every program comes directly from my practice – no generic templates, just techniques that work in real life.",
        "This Academy is my work, my passion, and my way of helping others master the craft with clarity and confidence."
      ]
    },
    about: {
      title: "About me",
      body: [
        "This academy is built from my own journey in braiding and extensions. What makes my work unique is that I cross structures and cultures – I’ve trained and worked with every hair type, from Afro to European to hybrid textures.",
        "Over the years I’ve developed methods that combine technical precision with cultural insight, shaped by experience in English-, German- and Russian-speaking markets. This mix of practice and perspective has created a body of knowledge and principles you won’t find anywhere else – practical tools to build a sustainable business in this craft."
      ]
    },
    courses: {
      title: "Online Courses"
    },
    masterclass: {
      label: "1:1 Masterclasses",
      title: "Learn my techniques privately",
      body: "I value your privacy and offer discreet tailored 1:1 experience built around your goals, pace and vision.",
      button: "Learn More"
    },
    benefits: {
      title: "The NOISM experience...",
      subtitle: "...means craftsmanship over trends.",
      cards: [
        {
          title: "Create With Intention",
          body: "You are not here to copy trends. You'll learn to build a foundation that lasts. Technically and financially.",
          image: homepageImg.benefits[0]
        },
        {
          title: "Precision as Art",
          body: "Understand how tension, sectioning and hair direction create long-term health and balance on every scalp.",
          image: homepageImg.benefits[1]
        },
        {
          title: "Your Signature",
          body: "You'll stop hiding behind brands and start standing behind your own work.",
          image: homepageImg.benefits[2]
        },
        {
          title: "Independence",
          body: "You will learn a framework to create your own rules to live by in your business.",
          image: homepageImg.benefits[3]
        }
      ]
    },
    workshops: {
      title: "In-person group education",
      label: "Group classes",
      body: "Elevate your skills through our group trainings to acquire the exclusive techniques that set you apart in the industry.",
      button: "Learn More"
    }
  },

  // ?<<<...COURSES PAGE...>>> //

  courses: {
    title: "Online Courses",
    labels: {
      levels: {
        beginner: "Beginner",
        intermediate: "Intermediate",
        advanced: "Advanced"
      },
      sale: "Sale",
      new: "New",
      isFree: "Free"
    },
    button: "Learn More",
    loading: "Processing..."
  },

  publicCourse: {
    back: "To all courses",
    levels: {
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced"
    },
    sale: "Sale",
    new: "New",
    isFree: "Free",
    button: "Enroll",
    info: {
      format: {
        title: "Format",
        body: "Online"
      },
      duration: "Duration",
      videos: "Videos",
      language: "Language"
    },
    goals: "What you'll learn",
    program: "Program",
    requirements: "Requirements",
    purchaseLink: {
      title: "Ready to Begin Your Braiding Journey?",
      body: "Transform your passion for braiding into a skill with our beginner-friendly course. With step-by-step guidance and practical techniques, you'll be well on your way to mastering the art of braiding. Don't wait — unlock your potential and start your journey today!",
      button: "Buy course"
    },
    contactLink: {
      title: "Still have questions?",
      body: "We're here to help! Reach out to us for any additional information or assistance you may need.",
      button: "Contact us"
    }
  },

  // ?<<<...DASHBOARD PAGE...>>> //

  dashboard: {
    title: "Academy",
    tabs: {
      discover: "Discover",
      enrolled: "Enrolled",
      completed: "Completed"
    },
    states: {
      empty: {
        title: "You haven't purchased any courses yet!",
        body: "Start your learning journey! | Explore our range of expert-led courses and take your braiding skills to the next level.",
        button: "Browse All"
      },
      completed: {
        title: "You have purchased all available courses",
        body: "All courses have been successfully added to your account.| Stay tuned for updates and upcoming courses, we update our catalog constantly."
      }
    },
    button: "Browse All",
    continueButton: "Open Course",
    levels: {
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced"
    },
    progress: "In progress",
    complete: "Complete",
    finished: "Completed",
    certificate: "Certificate"
  },

  privateCourse: {
    back: "To my courses",
    about: {
      title: "About the course"
    }
  },

  // ?<<<...WORKSHOPS PAGE STARTS HERE...>>>

  workshops: {
    hero: {
      label: "Group classes",
      title: "Transform your career",
      subtitle: "Group-trainings that make you rare, in-demand and high-ticket.",
      button: "Learn More"
    },
    classes: {
      title: "In-person group classes",
      button: "Learn More"
    },
    showcase: {
      title: "Classes that change your perception of hair",
      tiles: {
        [0]: {
          title: "Deconstructing of extensions",
          body: "Learn to completely rethink the fundamentals of extensions, from sourcing to application, with a focus on unmatched detail and precision",
          image: workshopsImg.about[0]
        },
        [1]: {
          title: "The intersection of art and business",
          body: "The program not only equips with technical skill but also empowers you with business strategies to attract high-ticket clients.",
          image: workshopsImg.about[1]
        },
        [2]: {
          title: "The only one of it's kind",
          body: "There is no other program in the world offering this depth of education in the art of braided base extensions.",
          image: workshopsImg.about[2]
        }
      }
    },
    ctaOne: {
      title: "Developed through years hands-on work across Slavic, Western-European and American markets.",
      body: "Transform your skill to stand out in the International industry",
      button: "I want to be part of it"
    },
    steps: {
      title: "Master the Art of Hair Extensions",
      cards: [
        {
          title: "Immersive Experience",
          body: "A fully immersive, six-day experience combining technical expertise, business insights, and artistic mastery.",
          image: workshopsImg.steps[0]
        },
        {
          title: "Exclusive Techniques",
          body: "Learn the refined, original single-track weaving technique designed specifically for European straight-to-wavy hair types.",
          image: workshopsImg.steps[1]
        },
        {
          title: "Complete Walkthrough",
          body: "Explore the complete lifecycle of extensions, from sourcing raw, single-donor hair to creating hand-knotted wefts.",
          image: workshopsImg.steps[2]
        },
        {
          title: "Health Focused",
          body: "Gain a deep understanding of hair structure, ensuring your extensions are seamless, secure, and safe for natural hair.",
          image: workshopsImg.steps[3]
        }
      ]
    },
    expectations: {
      title: "What can you expect?",
      list: [
        "Learn my signature technique for creating seamless, damage-free extensions using a braid base. Discover how this unique, handcrafted method outshines modern trends by offering superior longevity and a natural look.",
        "Understand how to analyze hair textures, densities, and lengths to customize extensions for every individual. You'll learn to craft bespoke solutions that align with your clients’ needs and elevate their confidence.",
        "Gain insider knowledge on selecting the finest materials, crafting with precision, and ensuring durability. My approach emphasizes attention to detail and the quality that high-paying clients expect.",
        "Go beyond the technique. Learn how to position your hand-tied extensions as a luxury service, market to high-end clients, and structure pricing to maximize your profitability. You will define your own artistic touch that will allow you to breathe your brand through any of your creations."
      ],
      button: "Save My Seat"
    },
    carousel: {
      title: "Our classes"
    },
    graduates: {
      title: "Students"
    },

    masterclass: {
      label: "1:1 Masterclasses",
      title: "Learn my techniques privately",
      body: "I value your privacy and offer discreet tailored 1:1 experience built around your goals, pace and vision.",
      button: "Learn More"
    },

    form: {
      contactCard: {
        title: "Ready to take a leap forward?",
        body: [
          "You’re almost set!  Please complete the form, to receive a personal response with the next steps!"
        ],
        contacts: {
          title: "Consultations",
          name: contactData.team.angelina.name,
          tel: contactData.team.angelina.tel,
          headshot: contactData.team.angelina.headshot,
          instagram: contactData.instagram,
          emailOption: "You can also reach us by e-mail",
          email: contactData.email
        }
      }
    },

    pages: {
      "modules-marketing": {
        cta: {
          title: "Who's it for?",
          body: "This course is designed for professionals who want to move beyond disposable, mass-produced hair and work with raw materials at the highest level of craftsmanship. You'll learn how to create truly long-lasting hand-tied wefts. Individually adjusted to the natural behaviour, texture and weight of the recipients hair. Its a rare and specialised discipline, taught with precision and depth that only years of real practise can offer."
        },
        checklist: {
          meta: "checklist",
          list: [
            {
              meta: "group-1",
              title: "You will learn:",
              list: [
                { title: "How to braids from scratch, tension-free with symmetry and accuracy" },
                { title: "Prepare and analyse clients and source correct and suitable hair for your future client" },
                { title: "Apply professional sectioning and placement of your hair pieces for ALL hair types"}
              ]
            },
            {
              meta: "group-2",
              title: "You'll walk away with:",
              list: [
                { title: "Technical clarity" },
                { title: "Confidence and consistency in your work" },
                { title: "Method that protects your clients hair health" },
                { title: "Tools to elevate your market position immediately" }
              ]
            }
          ]
        },
      },
    }
  },

  //  ?<<<...WORKSHOPS PAGE ENDS HERE...>>>

  // ?<<<...CONTACTS PAGE...>>> //

  contact: {
    title: "Contact us",
    form: {
      fields: {
        name: "Name",
        email: "Email",
        tel: "Phone",
        message: "Message"
      },
      errors: validationErrors.en,
      button: "Send message"
    },
    info: {
      title: "Please Note",
      body: [
        "Feel free to contact us to get information about the next possible course of your interest.",
        "WhatsApp or by call to schedule your individual appointment. We reply within 48h."
      ],
      contacts: {
        title: "Academy and classes",
        name: contactData.team.angelina.name,
        tel: contactData.team.angelina.tel,
        headshot: contactData.team.angelina.headshot,
        instagram: contactData.instagram,
        emailOption: "You can also reach us by e-mail",
        email: contactData.email
      }
    },
    feedback: {
      success: {
        title: "Thank you!",
        body: "We have received your inquiry and our team will ge back to you as soon as possible to resolve your issue.",
        button: {
          public: "to homepage",
          private: "to academy"
        }
      },
      error: {
        title: "Error has occurred",
        body: "Something went wrong while sending your message, please try again",
        button: "Reload form"
      }
    }
  },

  // ?<<<...CHECKOUT PAGE...>>> //
  checkout: {
    title: "Checkout",
    backButton: "To all courses",
    paymentButtons: {
      stripe: {
        button: "Pay with stripe",
        processing: "Processing"
      },
      free: {
        button: "Aquire course",
        processing: "Processing"
      }
    },
    states: {
      success: {
        title: "Payment successful!",
        subtitle: "Thank you for your purchase. Your payment has been processed successfully.",
        button: "Go to course"
      },
      error: {
        title: "Payment failed!",
        subtitle: "We are sorry, but there was an error processing your payment. Please try again or contact us.",
        button: "Try again"
      },
      alreadyPurchased: {
        title: "You already own this course!",
        subtitle: "You have already enrolled, dive back in to master your skills.",
        button: "Go to course"
      },
      notFound: {
        title: "No item is found!",
        subtitle: "Please select desired course on academy page and try again.",
        button: "Pick Course"
      }
    }
  },

  // ?<<<...MASTERCLASS PAGE...>>> //

  masterclass: {
    form: {
      contactCard: {
        title: "Ready to take it to another level?",
        body: [
          "You’re almost set!  Please complete the form, to receive a personal response with the next steps!"
        ],
        contacts: {
          title: "Consultations & classes",
          name: contactData.team.angelina.name,
          tel: contactData.team.angelina.tel,
          headshot: contactData.team.angelina.headshot,
          instagram: contactData.instagram,
          emailOption: "You can also reach us by e-mail",
          email: contactData.email
        }
      }
    }
  }
}

export const de = {
  button: {
    states: {
      upcoming: "Demnächst",
      active: "Mehr erfahren",
      finished: "Beendet"
    },
    book: "Jetzt buchen",
    applynow: "Apply Now",
    apply: "Apply"
  },
  labels: {
    workshops: "Group classes",
    masterclass: "1:1 Masterclasses",
    courses: "Online courses"
  },
  header: {
    nav: {
      homepage: "Startseite",
      contact: "kontakt",
      courses: "Online-Kurse",
      workshops: "Group classes",
      masterclass: "1:1 Masterclass",
      join: "beitreten",
      support: "unterstützung",
      academy: "akademie"
    },
    button: "beitreten",
  },
  footer: {
    nav: {
      homepage: "Homepage",
      academy: "Akademie",
      workshops: "Group classes",
      masterclass: "1:1 Masterclass",
      courses: "Online-Kurse",
      dashboard: "Dashboard",
      support: "unterstützung",
      contact: "Kontakt",
      terms: "AGB",
      signin: "Anmelden"
    },
    links: {
      contact: "Kontakt",
      follow: "Folgen"
    }
  },
  contactLink: {
    title: "Noch Fragen?",
    body: "Wir sind hier, um Ihnen zu helfen! Kontaktieren Sie uns für weitere Informationen oder Unterstützung.",
    button: "Kontaktieren"
  },

  teacher: {
    label: "Erfahren",
    title: "Lerne den Lehrer kennen",
    bio: "Angelina, unsere erfahrene Kursleiterin mit 13 Jahren Erfahrung im Flechten von Haaren. Sie ist von verschiedenen Kulturen, insbesondere der gambischen, beeinflusst und hat eine tiefe Leidenschaft für komplizierte Frisuren. Angelinas ganzheitlicher Ansatz zur Haarpflege macht sie zur idealen Lehrerin für das Meistern des Flechtens bei jedem Haartyp. Machen Sie mit und verbessern Sie Ihre Fähigkeiten!"
  },

  // ?<<<...HOME PAGE...>>> //

  homepage: {
    hero: {
      title: "Online-Kurse zur Flechtkunst",
      subtitle:
        "Entfesseln Sie Ihr Haarstyling-Potenzial mit unseren umfassenden Videokursen zu den neuesten Flechttechniken",
      buttons: {
        courses: "Online-Kurse",
        workshops: "Group classes"
      }
    },
    welcome: {
      title: "Welcome to NOISM Academy",
      subtitle:
        "Join me on a journey into hair artistry. This is an academy unlike anything you've seen so far online. Im happy to have you on board and learn with me."
    },
    noismway: {
      title: "The NOISM Way",
      body: [
        "I created NOISM Academy to share my methods, developed over 20 years in braiding and extensions. Every program comes directly from my practice – no generic templates, just techniques that work in real life.",
        "This Academy is my work, my passion, and my way of helping others master the craft with clarity and confidence."
      ]
    },
    about: {
      title: "About me",
      body: [
        "This academy is built from my own journey in braiding and extensions. What makes my work unique is that I cross structures and cultures – I’ve trained and worked with every hair type, from Afro to European to hybrid textures.",
        "Over the years I’ve developed methods that combine technical precision with cultural insight, shaped by experience in English-, German- and Russian-speaking markets. This mix of practice and perspective has created a body of knowledge and principles you won’t find anywhere else – practical tools to build a sustainable business in this craft."
      ]
    },
    courses: {
      title: "Online Courses"
    },
    masterclass: {
      label: "1:1 Masterclasses",
      title: "Learn my techniques privately",
      body: "I value your privacy and offer discreet tailored 1:1 experience built around your goals, pace and vision.",
      button: "Learn More"
    },
    benefits: {
      title: "Möglichkeiten der Flechtkunst Online-Kurse",
      subtitle: "Entdecken Sie die Vorteile des Lernens mit unseren hochwertigen Videokursen",
      cards: [
        {
          title: "Experten wissen",
          body: "Lernen Sie direkt von erfahrenen Fachleuten, die in der Flechtbranche führend sind",
          image: homepageImg.benefits[0]
        },
        {
          title: "Flexibles Lernen",
          body: "Meistern Sie die Kunst des Flechtens bequem von zu Hause aus mit unseren vollständig online verfügbaren Kursen",
          image: homepageImg.benefits[1]
        },
        {
          title: "Karriere förderung",
          body: "Erwerben Sie die Fähigkeiten, um in hochklassigen Luxussalons zu arbeiten und sich als erstklassiger Flechtkünstler hervorzuheben",
          image: homepageImg.benefits[2]
        },
        {
          title: "Fähigkeits zertifizierung",
          body: "Erhalten Sie ein offizielles Zertifikat, das Ihr Fachwissen bestätigt und Ihre Karriere fördert",
          image: homepageImg.benefits[3]
        }
      ]
    },
    workshops: {
      title: "Präsenzunterricht in Gruppen",
      label: "Group classes",
      body: "Verbessern Sie Ihre Fähigkeiten durch unsere Gruppentrainings und erwerben Sie exklusive Techniken, mit denen Sie sich in der Branche von anderen abheben.",
      button: "Weitere Informationen"
    }
  },

  // ?<<<...COURSES PAGE...>>> //

  courses: {
    title: "Online-Kurse",
    labels: {
      levels: {
        beginner: "Anfänger",
        intermediate: "Fortgeschritten",
        advanced: "Experte"
      },
      sale: "Sale",
      new: "Neu",
      isFree: "Frei"
    },
    button: "Mehr Erfahren",
    loading: "Verarbeitung..."
  },
  publicCourse: {
    back: "zu allen Kursen",
    levels: {
      beginner: "Anfänger",
      intermediate: "Fortgeschritten",
      advanced: "Experte"
    },
    sale: "Sale",
    new: "Neu",
    isFree: "Frei",
    button: "Kurs kaufen",
    info: {
      format: {
        title: "Format",
        body: "Online"
      },
      duration: "Dauer",
      videos: "Videos",
      language: "Sprache"
    },
    goals: "Was Sie lernen werden",
    program: "Programme",
    requirements: "Anforderungen",
    purchaseLink: {
      title: "Bereit, Ihre Lernreise zu beginnen?",
      body: "Verwandeln Sie Ihre Leidenschaft fürs Flechten mit unserem anfängerfreundlichen Kurs in eine Fertigkeit. Mit einer Schritt-für-Schritt-Anleitung und praktischen Techniken sind Sie auf dem besten Weg, die Kunst des Flechtens zu meistern. Warten Sie nicht – entfalten Sie Ihr Potenzial und beginnen Sie Ihre Reise noch heute!",
      button: "Kurs kaufen"
    },
    contactLink: {
      title: "Noch Fragen?",
      body: "Wir sind hier, um Ihnen zu helfen! Kontaktieren Sie uns für weitere Informationen oder Unterstützung.",
      button: "Kontaktieren"
    }
  },

  // ?<<<...DASHBOARD PAGE...>>> //

  dashboard: {
    title: "Akademie",
    tabs: {
      discover: "Entdecken",
      enrolled: "Eingeschrieben",
      completed: "Abgeschlossen"
    },
    states: {
      empty: {
        title: "Sie haben noch keine Kurse gekauft!",
        body: "Beginnen Sie Ihre Lernreise!| Entdecken Sie unser Angebot an von Experten geleiteten Kursen und bringen Sie Ihre Flechtfähigkeiten auf die nächste Stufe.",
        button: "Alle Kurse"
      },
      completed: {
        title: "Sie haben alle verfügbaren Kurse abgeschlossen!",
        body: "Alle Kurse wurden erfolgreich zu Ihrem Konto hinzugefügt. Bleiben Sie dran für Updates und kommende Kurse"
      }
    },
    button: "Kurs buchen",
    continueButton: "Offener Kurs",
    levels: {
      beginner: "Anfänger",
      intermediate: "Fortgeschritten",
      advanced: "Experte"
    },
    progress: "Im Gange",
    complete: "Abgeschlossen",
    finished: "Abgeschlossen",
    certificate: "Zertifikat"
  },

  privateCourse: {
    back: "Zu meinen Kursen",
    about: {
      title: "Über den Kurs"
    }
  },

  // ?<<<...WORKSHOPS PAGE STARTS HERE...>>>

  workshops: {
    hero: {
      label: "Group classes",
      title: "Transform your career",
      subtitle: "Group-trainings that make you rare, in-demand and high-ticket.",
      button: "Learn More"
    },
    classes: {
      title: "Präsenzunterricht in Gruppen",
      button: "Learn More"
    },
    showcase: {
      title: "Classes that change your perception of hair",
      tiles: {
        [0]: {
          title: "Deconstructing of extensions",
          body: "Learn to completely rethink the fundamentals of extensions, from sourcing to application, with a focus on unmatched detail and precision",
          image: workshopsImg.about[0]
        },
        [1]: {
          title: "The intersection of art and business",
          body: "The program not only equips with technical skill but also empowers you with business strategies to attract high-ticket clients.",
          image: workshopsImg.about[1]
        },
        [2]: {
          title: "The only one of it's kind",
          body: "There is no other program in the world offering this depth of education in the art of braided base extensions.",
          image: workshopsImg.about[2]
        }
      }
    },
    ctaOne: {
      title: "Developed through years hands-on work across Slavic, Western-European and American markets.",
      body: "Transform your skill to stand out in the International industry",
      button: "I want to be part of it"
    },
    steps: {
      title: "Master the Art of Hair Extensions",
      cards: [
        {
          title: "Immersive Experience",
          body: "A fully immersive, six-day experience combining technical expertise, business insights, and artistic mastery.",
          image: workshopsImg.steps[0]
        },
        {
          title: "Exclusive Techniques",
          body: "Learn the refined, original single-track weaving technique designed specifically for European straight-to-wavy hair types.",
          image: workshopsImg.steps[1]
        },
        {
          title: "Complete Walkthrough",
          body: "Explore the complete lifecycle of extensions, from sourcing raw, single-donor hair to creating hand-knotted wefts.",
          image: workshopsImg.steps[2]
        },
        {
          title: "Health Focused",
          body: "Gain a deep understanding of hair structure, ensuring your extensions are seamless, secure, and safe for natural hair.",
          image: workshopsImg.steps[3]
        }
      ]
    },
    expectations: {
      title: "What can you expect?",
      list: [
        "Learn my signature technique for creating seamless, damage-free extensions using a braid base. Discover how this unique, handcrafted method outshines modern trends by offering superior longevity and a natural look.",
        "Understand how to analyze hair textures, densities, and lengths to customize extensions for every individual. You'll learn to craft bespoke solutions that align with your clients’ needs and elevate their confidence.",
        "Gain insider knowledge on selecting the finest materials, crafting with precision, and ensuring durability. My approach emphasizes attention to detail and the quality that high-paying clients expect.",
        "Go beyond the technique. Learn how to position your hand-tied extensions as a luxury service, market to high-end clients, and structure pricing to maximize your profitability. You will define your own artistic touch that will allow you to breathe your brand through any of your creations."
      ],
      button: "Save My Seat"
    },
    carousel: {
      title: "Our classes"
    },
    graduates: {
      title: "Students"
    },

    masterclass: {
      label: "1:1 Masterclasses",
      title: "Learn my techniques privately",
      body: "I value your privacy and offer discreet tailored 1:1 experience built around your goals, pace and vision.",
      button: "Learn More"
    },

    form: {
      contactCard: {
        title: "Ready to take a leap forward?",
        body: [
          "You’re almost set!  Please complete the form, to receive a personal response with the next steps!"
        ],
        contacts: {
          title: "Consultations",
          name: contactData.team.angelina.name,
          tel: contactData.team.angelina.tel,
          headshot: contactData.team.angelina.headshot,
          instagram: contactData.instagram,
          emailOption: "You can also reach us by e-mail",
          email: contactData.email
        }
      }
    },

    pages: {
      "modules-marketing": {
        cta: {
          title: "Who's it for?",
          body: "This course is designed for professionals who want to move beyond disposable, mass-produced hair and work with raw materials at the highest level of craftsmanship. You'll learn how to create truly long-lasting hand-tied wefts. Individually adjusted to the natural behaviour, texture and weight of the recipients hair. Its a rare and specialised discipline, taught with precision and depth that only years of real practise can offer."
        },
        checklist: {
          meta: "checklist",
          list: [
            {
              meta: "group-1",
              title: "You will learn:",
              list: [
                { title: "How to braids from scratch, tension-free with symmetry and accuracy" },
                { title: "Prepare and analyse clients and source correct and suitable hair for your future client" },
                { title: "Apply professional sectioning and placement of your hair pieces for ALL hair types"}
              ]
            },
            {
              meta: "group-2",
              title: "You'll walk away with:",
              list: [
                { title: "Technical clarity" },
                { title: "Confidence and consistency in your work" },
                { title: "Method that protects your clients hair health" },
                { title: "Tools to elevate your market position immediately" }
              ]
            }
          ]
        },
      },
    }
  },

  //  ?<<<...WORKSHOPS PAGE ENDS HERE...>>>


  // ?<<<...CONTACTS PAGE...>>> //

  contact: {
    title: "Kontakt",
    form: {
      fields: {
        name: "Name",
        email: "Email",
        tel: "Telefon",
        message: "Nachricht"
      },
      errors: validationErrors.de,
      button: "Nachricht senden"
    },
    info: {
      title: "Bitte beachten",
      body: [
        "Falls Sie weitere Informationen zu einem möglichen Kurs Ihres Interesses benötigen, können Sie uns kontaktieren.",
        "WhatsApp oder per Telefon vereinbaren. Wir antworten innerhalb von 48 Stunden."
      ],
      contacts: {
        title: "Akademie und Kurse",
        name: contactData.team.angelina.name,
        tel: contactData.team.angelina.tel,
        headshot: contactData.team.angelina.headshot,
        instagram: contactData.instagram,
        emailOption: "Sie können uns auch per e-mail erreichen",
        email: contactData.email
      }
    },
    feedback: {
      success: {
        title: "Ich danke Ihnen!",
        body: "Wir haben Ihre Anfrage erhalten und unser Team wird sich so schnell wie möglich mit Ihnen in Verbindung setzen, um Ihr Problem zu lösen.",
        button: {
          public: "zur Homepage",
          private: "zur Akademie"
        }
      },
      error: {
        title: "Fehler ist aufgetreten",
        body: "Beim Senden Ihrer Nachricht ist etwas schief gelaufen, please try again",
        button: "Form nachladen"
      }
    }
  },

  // ?<<<...CHECKOUT PAGE...>>> //
  checkout: {
    title: "Kasse",
    backButton: "Zu allen kursen",
    freeButton: "Kurs holen",
    paymentButtons: {
      stripe: {
        button: "Bezahlen mit Stripe",
        processing: "Verarbeitung"
      },
      free: {
        button: "Kurs holen",
        processing: "Verarbeitung"
      }
    },
    states: {
      success: {
        title: "Zahlung erfolgreich!",
        subtitle: "Vielen Dank für Ihren Einkauf. Ihre Zahlung wurde erfolgreich verarbeitet.",
        button: "Zum Kurs"
      },
      error: {
        title: "Zahlung gescheitert!",
        subtitle:
          "Es tut uns leid, aber bei der Bearbeitung Ihrer Zahlung ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
        button: "Erneut versuchen"
      },
      alreadyPurchased: {
        title: "Sie besitzen diesen Kurs bereits!",
        subtitle: "Sie haben sich bereits eingeschrieben und möchten Ihre Kenntnisse weiter vertiefen.",
        button: "Zum Kurs"
      },
      notFound: {
        title: "Kein Artikel gefunden!",
        subtitle: "Bitte wählen Sie den gewünschten Kurs und versuchen Sie es erneut.",
        button: "Kurse erkunden"
      }
    }
  },
  // ?<<<...MASTERCLASS PAGE...>>> //

  masterclass: {
    form: {
      contactCard: {
        title: "Bist du bereit, es auf eine andere Ebene zu bringen?",
        body: [
          "Sie sind fast fertig!  Bitte füllen Sie das Formular aus, um eine persönliche Antwort mit den nächsten Schritten zu erhalten!"
        ],
        contacts: {
          title: "Beratungen & Unterricht",
          name: contactData.team.angelina.name,
          tel: contactData.team.angelina.tel,
          headshot: contactData.team.angelina.headshot,
          instagram: contactData.instagram,
          emailOption: "Sie können uns auch per E-Mail erreichen",
          email: contactData.email
        }
      }
    }
  }
}
