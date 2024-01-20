import { HeaderLinks, ServicesProps } from "@/types";

export const headerLinks: HeaderLinks[] = [
    {
        route: '/',
        label: "Home"
    },
    {
        route: '/about',
        label: "About"
    },
    {
        route: '/team',
        label: "Our Team"
    },
    {
        route: '/services',
        label: "Services"
    },
    {
        route: '/contact',
        label: "Contact"
    },
]

export const servicesContent: ServicesProps[] = [
    {
        icon:"https://res.cloudinary.com/demw7uh0v/image/upload/v1705423826/Graceland%20Psychiatry%20web%20design/RemixIcon_SVG_2307021200/psychotherapy-fill_xrbwof.svg",
        BoxTitle: "Psychiatric Evaluation and Testing",
        boxDesc: "We specialize in conducting thorough psychiatric evaluation for children and adults",
        serviceLink: "/services/psychiatric"
    },
    {
        icon:"https://res.cloudinary.com/demw7uh0v/image/upload/v1705423826/Graceland%20Psychiatry%20web%20design/RemixIcon_SVG_2307021200/brain-fill_vc1a8g.svg",
        BoxTitle: "Neuropsychological Testing For ADHD",
        boxDesc: "We offer ADHD testing service through complete psychiatric evaluation and neuropsychological testing and T.O.V.A",
        serviceLink: "/services/neuro"
    },
    {
        icon:"https://res.cloudinary.com/demw7uh0v/image/upload/v1705423822/Graceland%20Psychiatry%20web%20design/RemixIcon_SVG_2307021200/medicine-bottle-fill_qfkdbs.svg",
        BoxTitle: "Medication Management",
        boxDesc: "We provide medication management for a wide range of psychiatric disorders",
        serviceLink: "/services/meditation"
    },
    {
        icon:"https://res.cloudinary.com/demw7uh0v/image/upload/v1705423824/Graceland%20Psychiatry%20web%20design/RemixIcon_SVG_2307021200/capsule-fill_har5ci.svg",
        BoxTitle: "Vitamins And Supplements",
        boxDesc: "We recommend vitamins and supplements that may be helpful as adjuncts in the treatment of certain mental health disorders",
        serviceLink: "/services/vitamins"
    },
    {
        icon:"https://res.cloudinary.com/demw7uh0v/image/upload/v1705423825/Graceland%20Psychiatry%20web%20design/RemixIcon_SVG_2307021200/chat-smile-2-fill_oifm6h.svg",
        BoxTitle: "Telehealth",
        boxDesc: "You may choose to see your doctor from the comfort of your home by taking advantage of our virtual telehealth option ",
        serviceLink: "/services/telehealth"
    },
    {
        icon:"https://res.cloudinary.com/demw7uh0v/image/upload/v1705423824/Graceland%20Psychiatry%20web%20design/RemixIcon_SVG_2307021200/empathize-fill_uucmve.svg",
        BoxTitle: "TMS Theraphy",
        boxDesc: "TMS Therapy is a neuromodulation treatment cleared by the US Food and Drug Administration (FDA) for patients suffering from treatment-resistant depression",
        serviceLink: "/services/telehealth"
    },
    {
        icon:"/assets/images/spravato.png",
        BoxTitle: "Spravato",
        boxDesc: "Intranasal Esketamine for rapid resolution of treatment-resistant depression and suicidal thoughts",
        serviceLink: "/services/spravato"
    },
]

export const Partners = [
    "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423833/Graceland%20Psychiatry%20web%20design/icon%20folder/BlueCross-BlueShield_q5qch5.svg",
    "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423833/Graceland%20Psychiatry%20web%20design/icon%20folder/Aetna-Inc_fxm190.svg",
    "/assets/images/evernorth.png",
    "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423832/Graceland%20Psychiatry%20web%20design/icon%20folder/CIGNA_lriesv.svg",
    "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423832/Graceland%20Psychiatry%20web%20design/icon%20folder/optum-logo-vector/optum-logo-vector_rthdom.svg",
    "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423833/Graceland%20Psychiatry%20web%20design/icon%20folder/unitedhealthcare-2_ybw1fg.svg",
    "/assets/images/tricare.png",
    "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423832/Graceland%20Psychiatry%20web%20design/icon%20folder/Medicare__2_wip3wt.png",
]
export const PaymentMethod = [
    "/assets/images/mastercard.png",
    "/assets/images/american_express.png",
    "/assets/images/discovery.png",
    "/assets/images/visa.png",
]

export const HomeTherapyContent = [
    {
        icon: "/assets/images/verified.png",
        title: "Non-Invasive",
        desc: "Meaning that it does not involve surgery. It does not require any anaesthesia or sedation. The patient remains awake and alert during the treatment and can drive home after the treatment."
    },
    {
        icon: "/assets/images/verified.png",
        title: "Non-Systemic",
        desc: "Meaning that it is not taken by mouth and does not circulate in the blood stream throughout the body"
    },
]

export const psychiatricContent = [
    {
        icon: "/assets/images/verified.png",
        title: "Initial Psychiatric Evaluation",
        desc: "Takes about one hour, and involves detailed psychiatric history, mental status examination, assessment and  treatment plan formulation.",
        payment: "Self-pay $300"
    },
    {
        icon: "/assets/images/verified.png",
        title: "Follow-up Psychiatric Visit",
        desc: "Takes about 20 minutes, and involves assessing changes since the last visit, medication effectiveness and side effects, reviewing relevant labs and coordinating referrals.",
        payment: "Self-pay $150"
    },
]

export const FooterLinks = [
    {
        title:"Social",
        links:[
            {
                name: 'Tiktok',
                link: "https://www.tiktok.com"
            },
            {
                name: 'Facebook',
                link: "https://www.facebook.com"
            },
            {
                name: 'Youtube',
                link: "https://www.youtube.com"
            },
        ]
    },
    {
        title:"Company",
        links:[
            {
                name: 'About',
                link: "/about"
            },
            {
                name: 'Services',
                link: "/services"
            },
            {
                name: 'Our Team',
                link: "/team"
            },
        ]
    }
]

export const TeamMembers = [
    {
        name: "Femi Popoola",
        position: "MD, MS",
        occu: "Board-Certified General Psychiatrist Board-Certified Child and Adolescent Psychiatrist",
        image: "/assets/images/aboutImage.png"
    },
    {
        name: "Brandon Brewer",
        position: "MD",
        occu: "Child and Adolescent Psychiatrist",
        image: "/assets/images/brewer.png"
    },
    {
        name: "Jordan Davis",
        position: "MSN, PMHNP-BC",
        occu: "Psychiatric Nurse Practitioner",
        image: "/assets/images/davis.png"
    },
    {
        name: "Raquel Vallejo-Moore",
        position: "MSHP, PA-C",
        occu: "Psychiatric Physician Assistant",
        image: "/assets/images/moore.png"
    },
    {
        name: "Taiwo Okubanjo",
        position: "PMHNP-BC, FNP-BC, APRN",
        occu: "Psychiatric Nurse Practitioner",
        image: "/assets/images/taiwo.png"
    },
    {
        name: "Steve Erimwioghae",
        position: "MSN, PMHNP-BC",
        occu: "Psychiatric Nurse Practitioner",
        image: "/assets/images/steve.png"
    },
    {
        name: "Michael Davis",
        position: "MSN, PMHNP-BC",
        occu: "PA-C, M.S. CAQQ (Psychiatry)",
        image: "/assets/images/michael.png"
    },
    {
        name: "Rodney Ho",
        position: "PH.D., PA-C",
        occu: "Psychiatric Physician Assistant",
        image: "/assets/images/steve.png"
    },
]



export const ServicesContent = [
    {
        background: "black",
        title: "Psychiatric Evaluation and Testing",
        desc: "We specialize in conducting thorough psychiatric evaluation for children and adults",
        otherClasses: "bg-primary-500 text-white",
        serviceLink: "/services/psychiatric",
        image: "/assets/images/psyservice.png"
    },
    {
        background: "#00ACEA",
        title: "Neuropsychological Testing For ADHD",
        desc: "We offer ADHD testing service for children and adults through complete psychiatric evaluation and neuropsychological testing using T.O.V.A",
        otherClasses: "bg-white text-red-900",
        serviceLink: "/services/neuropsychological",
        image: "/assets/images/neurosec.png"
    },
    {
        background: "#001F4D",
        title: "Medication Management",
        desc: "We provide medication management for a wide range of psychiatric disorders",
        otherClasses: "bg-white text-[#001F4D]",
        serviceLink: "/services/medication",
        image: "/assets/images/medication.png"
    },
    {
        background: "#FFC400",
        title: "Vitamins and Supplements",
        desc: "We recommend vitamins and supplements that may be helpful as adjuncts in the treatment of certain mental health disorders",
        otherClasses: "bg-white text-[#FFC400]",
        serviceLink: "/services/vitamins",
        image: "/assets/images/vitaminsec.png"
    },
    {
        background: "#999",
        title: "Telehealth",
        desc: "You may choose to see your doctor from the comfort of your home by taking advantage of our virtual tele health option",
        otherClasses: "bg-white text-[#999]",
        serviceLink: "/services/telehealth",
        image: "/assets/images/telehealthsec.png"
    },
    {
        background: "#FF4500",
        title: "TMS Therapy",
        desc: "TMS Therapy is a neuromodulation treatment cleared by the US Food and Drug Administration (FDA) for patients suffering from treatment-resistant depression",
        otherClasses: "bg-white text-[#FF4500]",
        serviceLink: "/services/tmstherapy",
        image: "/assets/images/therapysec.png"
    },
    {
        background: "#0C6",
        title: "Spravato Nasal Spray",
        desc: "Intranasal Esketamine for rapid resolution of treatment-resistant depression and suicidal thoughts",
        otherClasses: "bg-white text-[#0C6]",
        serviceLink: "/services/spravato",
        image: "/assets/images/spravatosec.png"
    },
]