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
        icon:"/assets/images/psychiatry.png",
        BoxTitle: "Psychiatric Evaluation and Testing",
        boxDesc: "We specialize in conducting thorough psychiatric evaluation for children and adults",
        serviceLink: "/services/psychiatric"
    },
    {
        icon:"/assets/images/neuro.png",
        BoxTitle: "Neuropsychological Testing For ADHD",
        boxDesc: "We offer ADHD testing service through complete psychiatric evaluation and neuropsychological testing and T.O.V.A",
        serviceLink: "/services/neuro"
    },
    {
        icon:"/assets/images/meditation.png",
        BoxTitle: "Medication Management",
        boxDesc: "We provide medication management for a wide range of psychiatric disorders",
        serviceLink: "/services/meditation"
    },
    {
        icon:"/assets/images/vitamins.png",
        BoxTitle: "Vitamins And Supplements",
        boxDesc: "We recommend vitamins and supplements that may be helpful as adjuncts in the treatment of certain mental health disorders",
        serviceLink: "/services/vitamins"
    },
    {
        icon:"/assets/images/telehealth.png",
        BoxTitle: "Telehealth",
        boxDesc: "You may choose to see your doctor from the comfort of your home by taking advantage of our virtual telehealth option ",
        serviceLink: "/services/telehealth"
    },
    {
        icon:"/assets/images/tmstherapy.png",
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
    "/assets/images/blue_cross.png",
    "/assets/images/aetna.png",
    "/assets/images/evernorth.png",
    "/assets/images/Cigna.png",
    "/assets/images/optum.png",
    "/assets/images/unitedhealthcare.png",
    "/assets/images/tricare.png",
    "/assets/images/medicare.png",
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
        image: "/assets/images/brewer.png"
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