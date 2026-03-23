import { BatteryCharging,
    BotMessageSquare,
    Fingerprint,
    GlobeLock,
    PlugZap,
    ShieldHalf, 
    type LucideIcon} from "lucide-react";

    import lamp from "../assets/PP/lamp.png"
    import scan from "../assets/PP/scan.jpg"
    import cool from "../assets/PP/cool.jpg"
    import win from "../assets/PP/WIN.jpg"

    
    export const pictures = [
        {
            image: lamp,
        },
    ];


    export interface features {
        Icon?: LucideIcon;
        text: string;
        description: string;
    };

    export interface checkListItems {
        title: string;
        description: string;
    };

    export interface PriceOption {
        title: string;
        price: string;
        features: string[];
    };

    export interface Testimonials {
        user: string;
        company: string;
        image: string;
        text: string;

    }

    export const navitems = [
    {label: "Features", to: "/features"},
    {label: "Workflow", to: "/workflow"},
    {label: "Pricing", to: "/pricing"},
    {label: "Testimonials", to: "/testimonials"},
];

export const features: features[] = [
    {
        Icon: BotMessageSquare,
        text: "Drag-and-Drop Interface",
        description:
        "In React/JSX, the className attribute should be class (though in React, you should use) In React, it should be autoPlay (camelCase)"
    },
    {
        Icon: Fingerprint,
        text: "Multi-Platform Compatibility",
        description:
        "In React/JSX, the className attribute should be class (though in React, you should use)"
    },
    {
        Icon: ShieldHalf,
        text: "Drag-and-Drop Interface",
        description:
        "In React/JSX, the className attribute should be class (though in React, you should use) In React, it should be autoPlay (camelCase)"
    },
    {
        Icon: PlugZap,
        text: "Drag-and-Drop Interface",
        description: "In React/JSX, the className attribute should be class (though in React, you should use"
    },
    {
        Icon: BatteryCharging,
        text: "Drag-and-Drop Interface",
        description: "In React/JSX, the className attribute should be class (though in React, you should use"
    },
    {
        Icon: GlobeLock,
        text: "Drag-and-Drop Interface",
        description: "In React/JSX, the className attribute should be class (though in React, you should use"
    },
];

export const checkListItems: checkListItems[] = [
    {
        title: "Code merge made easy",
        description: "Use Solution B (Icons as components) for dynamic styling."
    },

    {
        title: "Review code without worry",
        description: "Ensures features array matches the Feature interface."
    },

    {
        title: "AI assistance to reduce time",
        description: "There are no TypeScript type annotations."
    },

    {
        title: "Share work in minutes",
        description: "Use Solution B (Icons as components) for dynamic styling."
    },

];

export const priceOption: PriceOption[] = [
    {
        title: "Free",
        price: "$0",
        features: [
            "Private board Sharing",
            "5 Gb Storage",
            "Web Analytics",
            "Private Mode",
        ],
    },

    {
        title: "Pro",
        price: "$10",
        features: [
            "Private board Sharing",
            "10 Gb Storage",
            "Web Analytics (Advance)",
            "Private Mode",
        ],
    },

    {
        title: "Enterprise",
        price: "$30",
        features: [
            "Private board Sharing",
            "20 Gb Storage",
            "Web Analytics",
            "Private Mode",
        ],
    },
];

export const testimonials: Testimonials[] = [
    {
        user: "A. Musa",
        company: "Mai Gari Enterprice",
        image: scan,
        text: "Choose the solution that best matches your business logic. Option 1 is best if you need to distinguish between $0 and Free, while Option 2 is cleaner if Free means the same as $0."
    },

    {
        user: "Amazing Solution",
        company: "The Amazing Solution Enterprice",
        image: cool,
        text: "Choose the solution that best matches your business logic. Option 1 is best if you need to distinguish between $0 and Free, while Option 2 is cleaner if Free means the same as $0."
    },

    {
        user: "Favicon Pictures",
        company: "Favicon Pictures",
        image: cool,
        text: "Choose the solution that best matches your business logic. Option 1 is best if you need to distinguish between $0 and Free, while Option 2 is cleaner if Free means the same as $0. This error occurs because your type definition and actual data don't match. Let's fix this step by step:"
    },

    {
        user: "Abdul A Baba",
        company: "Mai Gari Enterprice",
        image: win,
        text: "Choose the solution that best matches your business logic. Option 1 is best if you need to distinguish between $0 and Free, while Option 2 is cleaner if Free means the same as $0."
    },

    {
        user: "Lafene JR",
        company: "The Family Business",
        image: scan,
        text: "Choose the solution that best matches your business logic. Option 1 is best if you need to distinguish between $0 and Free, while Option 2 is cleaner if Free means the same as $0. This error occurs because your type definition and actual data don't match. Let's fix this step by step:"
    },

    {
        user: "Jojo Anderson",
        company: "Anderson Corpratives",
        image: win,
        text: "Choose the solution that best matches your business logic. Option 1 is best if you need to distinguish between $0 and Free, while Option 2 is cleaner if Free means the same as $0."
    },
] 

export const resourcesLink = [
    {href: "", text: "Gettting Stardted"},
    {href: "", text: "Documentation"},
    {href: "", text: "Tutorials"},
    {href: "", text: "API Refrence"},
    {href: "", text: "Community Forum"},
];

export const platformLinks = [
    {href: "", text: "Features"},
    {href: "", text: "Supported Devices"},
    {href: "", text: "System Requirements"},
    {href: "", text: "Downloads"},
    {href: "", text: "Release Notes"},
];

export const communityLinks = [
    {href: "", text: "Events"},
    {href: "", text: "Meetings"},
    {href: "", text: "conference"},
    {href: "", text: "Hackathons"},
    {href: "", text: "Jobs"},
];