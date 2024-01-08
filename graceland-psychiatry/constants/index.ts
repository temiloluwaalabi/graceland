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
        BoxTitle: "Psychiatric Evaluation and Testing",
        boxDesc: "We specialize in conducting thorough psychiatric evaluation for children and adults",
        serviceLink: "/services/psychiatric"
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