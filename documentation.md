# Documentation for iPlayMusic
Rasmus Toft, WU12

## Tech-Stack
**Next.js**
 - framework based on react. which gives access to server-side components and -actions, and folder-based routing. server-side components and functions gives better access to security because the code is being tackled on the server rather than the client.

**React**
- is a library that gives us options to make components and handle states more easily. React has a big community with a big module library which is very active and well documented, it's also the worlds most used front-end library.

**React-Icons**
- Icon library which is used with React

**Git**
- is a version control system (VCS) which allows one to make branches and versions of the code so that one can easily go back in a previous code if a mistake was made. You would use GitHub together with Git.

**Tailwind**
a utility based mobile-first CSS library.

**SASS**
- Extension for CSS which allows you to make functions, variables, mixins and nesting. You can devide your CSS in modules and by that reuse code multiple places.

**Web-API from Spotify**
- A interface for access to spotify's data so you can make your own app. This is the only way to legally use spotify's data.

**Zod**
- Validating library for objects and strings. You use Zod to for examble: validate user-input formulars.

### Code-Example
"Path to the code example"




React Hooks-

useState() returns array with 2 elements, a state and one that sets the function for the state. useState() can use arguments "initial state" which is the value for the state at start.

useEffect() 






-----------------------------------------------------------------







# Dokumentation for iPlayMusic
Brian Emilius, WU12

<img src="./public/file.svg">

# Sådan kommer du i gang
`npm install`

`npm run dev`

https://minadresse.dk/iplaymusic
Jeg har valgt valgfri opgave A

## Tech-stack
* **Next.js**  
Et front-end framework baseret på React.js som også giver adgang til server-side komponenter og -actions, samt mappebaseret routing. Server-side komponenter og funktioner giver en større sikkerhed, da al koden afvikles på serveren fremfor i klienten.
* **React**  
Et bibliotek der giver mig mulighed for at lave komponenter og håndtere states på en god og let måde. React har et stort community med et stort modul-bibliotek, som er aktivt, vel-dokumenteret og vel-understøttet. Det er også det mest brugte front-end bibliotek i verden, så efterspørgslen på React-udviklere er stor.
* **Git**  
Et versionsstyringsværktøj, som lader mig lave branches og versioner af min kode, så jeg let kan gå tilbage til tidligere versioner, hvis jeg for eksempel har lavet en fejl. Jeg bruger Git sammen med GitHub.
* **Tailwind**  
Et utility-baseret mobile-first CSS bibliotek.
* **React-icons**  
Et ikon-bibliotek, som er beregnet på React.
* **SASS**  
En udvidelse til CSS, som lader mig lave funktioner, variabler, mixins og nesting. Jeg kan opdele min CSS i moduler og dermed genbruge kode flere steder.
* **Web-API fra Spotify**  
Et interface til at få adgang til Spotify's data, så jeg kan lave min egen app. Dette er den eneste måde hvor jeg lovligt kan få adgang til Spotify's data.
* **Zod**  
Et valideringsbibliotek til objekter og strings. Jeg bruger Zod til blandt andet at validere bruger-input fra formularer.

## Kode-eksempel
Common Header komponent (components/ui/common-header.jsx)
```jsx
export default function CommonHeader() {
	const pathname = usePathname();
	const [title, setTitle] = useState("");
	const router = useRouter();

	useEffect(function () {
		switch (pathname) {
			case "/":
				setTitle("Featured")
				break;
			case "/categories":
				setTitle("Categories");
				break;
		}
		return function() { ... }
	}, [pathname]);

	return (
		<div className="fixed bg-white top-0 left-0 px-6 pt-4 w-full z-100">
			<header className="flex justify-between mb-8">
				<button onClick={() => router.back()}>
					<LuChevronLeft />
				</button>
				<HeaderTitle level={2}>
					{title}
				</HeaderTitle>
				<button><LuSearch /></button>
			</header>
			...
		</div>
	)
}
```

Jeg starter med at kalde en React hook "useState" som er en funktion, der returnerer et array. Arrayet indeholder 2 elementer: Et state og en sætter-funktion til dette state. useState tager imod et argument "initialState" som er værdien for statet ved start.