
// Himanshu Chaudhary — Lab 12
// TypeScript Part 2: Precise Types

// Previous Lab — Variables and Data Types
const studentName: string = "Ada";
let labsCompleted: number = 6;
const isEnrolled: boolean = false;

labsCompleted = labsCompleted + 1;

console.log(`${studentName} has completed ${labsCompleted} labs.`);
console.log("Enrolled:", isEnrolled);


// Lab 10 — Check localStorage Availability
function storageAvailable(): boolean {
    try {
        const testKey = "__storage_test__";
        localStorage.setItem(testKey, "test");
        localStorage.removeItem(testKey);
        return true;
    } catch (error) {
        console.warn("localStorage unavailable:", error);
        return false;
    }
}

const canUseStorage: boolean = storageAvailable();


// LAB 12 — Part 1: Precise DOM Element Types
const likeBtn =
    document.querySelector<HTMLButtonElement>("#like-btn");

const likeCount =
    document.querySelector<HTMLParagraphElement>("#like-count");

const likeMessage =
    document.querySelector<HTMLElement>("#like-message");


// LAB 12 — Part 2: Union Types and Narrowing
function formatLikes(value: number | string): string {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }

    return `${value} likes`;
}

console.log(formatLikes(7));
console.log(formatLikes("7"));


// Lab 11 — Typed LikeCounter Object
const LikeCounter = {
    likes: canUseStorage
        ? Number(localStorage.getItem("likes")) || 0
        : 0,

    increment(): void {
        this.likes = this.likes + 1;

        if (canUseStorage) {
            localStorage.setItem(
                "likes",
                this.likes.toString()
            );
        }

        this.render();
    },

    render(): void {
        if (likeCount) {
            likeCount.textContent = formatLikes(this.likes);
        }

        if (likeMessage) {
            if (this.likes >= 10) {
                likeMessage.textContent =
                    "Wow, thanks for all the likes!";
            } else if (this.likes >= 5) {
                likeMessage.textContent =
                    "Glad you like it!";
            } else {
                likeMessage.textContent = "";
            }
        }
    }
};

LikeCounter.render();


// LAB 12 — Part 1: Defensive Null Guard
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function(): void {
        LikeCounter.increment();
    });
} else {
    console.warn(
        "Like button or count element missing from the page"
    );
}


// LAB 12 — Part 4: Literal Union Types
type Theme = "light" | "dark";

function getStoredTheme(): Theme {
    if (!canUseStorage) {
        return "light";
    }

    return localStorage.getItem("theme") === "dark"
        ? "dark"
        : "light";
}

function applyStoredTheme(): void {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
}


// Lab 10 — Persistent Dark Mode
const themeBtn =
    document.querySelector<HTMLButtonElement>("#theme-btn");

applyStoredTheme();

if (themeBtn) {
    themeBtn.addEventListener("click", function(): void {
        document.body.classList.toggle("dark");

        const isDark: boolean =
            document.body.classList.contains("dark");

        const currentTheme: Theme =
            isDark ? "dark" : "light";

        if (canUseStorage) {
            localStorage.setItem("theme", currentTheme);
        }
    });
}


// Previous Lab — ZIP Code Validation
const form =
    document.querySelector<HTMLFormElement>("form");

const zipInput =
    document.querySelector<HTMLInputElement>("#zip");

const zipPattern: RegExp = /^\d{5}$/;

if (form && zipInput) {
    form.addEventListener("submit", function(event: Event): void {
        event.preventDefault();

        const isValidZip: boolean =
            zipPattern.test(zipInput.value);

        console.log("ZIP entered:", zipInput.value);
        console.log("ZIP valid:", isValidZip);

        if (isValidZip) {
            alert("Valid ZIP code");
        } else {
            alert("ZIP code must contain exactly 5 digits.");
        }
    });
}


// Lab 11 — Typed Arrays and Loops
const goals: string[] = [
    "HTML",
    "CSS",
    "JavaScript",
    "Git"
];

const goalsList =
    document.querySelector<HTMLUListElement>("#goals-list");

if (goalsList) {
    goals.forEach(function(goal: string): void {
        const item: HTMLLIElement =
            document.createElement("li");

        item.textContent = goal;
        goalsList.appendChild(item);
    });
}


// Lab 9 — Promises
function getGreetingAfterDelay(): Promise<string> {
    return new Promise<string>(function(resolve) {
        setTimeout(function(): void {
            resolve("Hello from the future!");
        }, 800);
    });
}


// Lab 9 — Async/Await
async function showGreeting(): Promise<void> {
    const message: string =
        await getGreetingAfterDelay();

    console.log(message);
}

void showGreeting();


// Lab 11 — CatFact Interface
interface CatFact {
    fact: string;
    length: number;
}


// LAB 12 — Part 5: Async Function Return Type
const factBtn =
    document.querySelector<HTMLButtonElement>("#fact-btn");

const factDisplay =
    document.querySelector<HTMLElement>("#fact-display");

async function loadFact(): Promise<void> {
    if (!factDisplay) {
        return;
    }

    factDisplay.textContent = "Loading...";

    try {
        const response: Response =
            await fetch("https://catfact.ninja/fact");

        if (!response.ok) {
            throw new Error("Server responded with an error");
        }

        const data =
            (await response.json()) as CatFact;

        factDisplay.textContent = data.fact;

    } catch (error) {
        factDisplay.textContent =
            "Couldn't load a fact right now. Try again.";

        console.error(error);
    }
}

if (factBtn && factDisplay) {
    factBtn.addEventListener("click", loadFact);
}


// LAB 12 — Part 3: Optional Properties and Interface
interface UserLocation {
    latitude: number;
    longitude: number;
    accuracy?: number;
}


// Lab 10 — Geolocation API
const locationBtn =
    document.querySelector<HTMLButtonElement>("#location-btn");

const locationDisplay =
    document.querySelector<HTMLElement>("#location-display");

if (locationBtn && locationDisplay) {
    locationBtn.addEventListener("click", function(): void {

        if (!("geolocation" in navigator)) {
            locationDisplay.textContent =
                "Geolocation isn't supported.";
            return;
        }

        locationDisplay.textContent =
            "Getting your location...";

        navigator.geolocation.getCurrentPosition(
            function(position: GeolocationPosition): void {

                const here: UserLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy
                };

                locationDisplay.textContent =
                    `You're near ${here.latitude.toFixed(2)}, ` +
                    `${here.longitude.toFixed(2)}`;
            },

            function(error: GeolocationPositionError): void {
                if (error.code === 1) {
                    locationDisplay.textContent =
                        "Location access was denied.";
                } else {
                    locationDisplay.textContent =
                        "Couldn't get your location right now.";
                }

                console.warn("Geolocation error:", error);
            }
        );
    });
}


// Lab 11 — Graduate Extension: Generic Functions
function saveToStorage<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

function loadFromStorage<T>(key: string): T | null {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : null;
}

if (canUseStorage) {
    saveToStorage<number>("testLikes", 5);

    const savedLikes =
        loadFromStorage<number>("testLikes");

    console.log("Saved number:", savedLikes);

    const sampleFact: CatFact = {
        fact: "Cats have excellent night vision.",
        length: 33
    };

    saveToStorage<CatFact>("lastFact", sampleFact);

    const savedFact =
        loadFromStorage<CatFact>("lastFact");

    console.log("Saved CatFact:", savedFact);
}


// LAB 12 — Graduate Extension: Utility Types
type PartialLocation = Partial<UserLocation>;

type FixedLocation =
    Readonly<Required<UserLocation>>;


// Demonstrate Partial<T>
function demoPartialLocation(): void {
    const empty: PartialLocation = {};

    console.log(
        "PartialLocation with no properties at all is valid:",
        empty
    );
}


// Demonstrate Readonly<Required<T>>
function demoFixedLocation(): void {
    const fixed: FixedLocation = {
        latitude: 41.88,
        longitude: -87.63,
        accuracy: 10
    };

    console.log(
        "FixedLocation value (read-only, all three properties guaranteed present):",
        fixed.latitude,
        fixed.longitude,
        fixed.accuracy
    );

    // Uncomment temporarily for the required error screenshot:
    // fixed.latitude = 50;
}

demoPartialLocation();
demoFixedLocation();


// End of Lab 12
