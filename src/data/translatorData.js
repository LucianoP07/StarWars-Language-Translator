export const LANGUAGES = [
    { value: "basic", label: "Galactic Basic (English)" },
    { value: "aurebesh", label: "Aurebesh" },
    { value: "huttese", label: "Huttese" },
    { value: "mandoa", label: "Mando'a" },
]

export const PHRASES = {
    basic: [
        "Hello there",
        "May the Force be with you",
        "I have a bad feeling about this",
    ],
    aurebesh: [
        "May the Force be with you",
        "Hello there",
        "Do or do not, there is no try",
    ],
    huttese: [
        "Bring me Solo",
        "How much?",
        "No money, no parts",
    ],
    mandoa: [
        "This is the way",
        "Hello friend",
        "I'm a Mandalorian",
    ],
};


const DICTIONARIES = {
    mandoa: {
        phrases: {
            "this is the way": "Kaysh mirsh solus — Oya!",
            "hello friend": "Su cuy'gar, burc'ya",
            "i'm a mandalorian": "Ni cuyir Mando'ad",
        },
        words: {
            hello: "su'cuy",
            hi: "su'cuy",
            friend: "burc'ya",
            family: "aliit",
            war: "kotep",
            victory: "kote",
            honor: "kote",
            yes: "elek",
            no: "nayc",
            thanks: "vor'e",
            thank: "vor'e",
            love: "copaad",
            way: "sol'yc",
            mandalorian: "Mando'ad",
            i: "ni",
            you: "gar",
            we: "mhi",
            good: "jatne",
            bad: "dush",
            drink: "tihaar",
        },
    },
    huttese: {
        phrases: {
            "bring me solo": "Bargon yanah coto da Solo",
            "how much?": "Kuna kee?",
            "no money, no parts": "Chesko ne wermo, ne parts",
        },
        words: {
            hello: "achuta",
            hi: "achuta",
            yes: "h'chu",
            no: "no",
            friend: "jaba",
            money: "wupiupi",
            fool: "sleemo",
            bounty: "kava",
            help: "koee",
            die: "di",
            kill: "kava",
            good: "pasa",
            you: "pateesa",
            me: "da",
            i: "da",
            goodbye: "pateesa",
            bring: "bargon",
        },
    },
};

export function translateText(text, targetLang) {
    if (!text.trim() || !targetLang) return ""
    const normalized = text.trim().toLowerCase()

    if (targetLang === "basic") return text

    if (targetLang === "aurebesh") return text.toUpperCase()
    const dict = DICTIONARIES[targetLang]
    if(!dict) return text

    if (dict.phrases[normalized]) {
        return dict.phrases[normalized];
    }


    return text
        .split(" ")
        .map((word) => {
            const clean = word.toLowerCase().replace(/[^a-z0-9']/g, "");
            const translated = dict.words[clean];
            if (!translated) return word;
            const trailingPunct = word.match(/[^a-zA-Z0-9']+$/)?.[0] || "";
            return translated + trailingPunct;
        })
        .join(" ");
}