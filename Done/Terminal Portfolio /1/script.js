// Utility function to create elements with attributes
function createElement(tag, attributes) {
	const element = document.createElement(tag);
	for (const key in attributes) {
		element.setAttribute(key, attributes[key]);
	}
	return element;
}

// Utility function to append multiple children to a parent
function appendChildren(parent, children) {
	children.forEach((child) => {
		parent.appendChild(child);
	});
}

// App component
function App() {
	const theme = "dark"; // Initial theme
	const app = document.getElementById("app");

	// Theme variables
	const themeVars =
		theme === "dark"
			? {
					app: { backgroundColor: "#333444" }
					// Add other theme variables
			  }
			: {
					app: { backgroundColor: "#ACA9BB" }
					// Add other theme variables
			  };

	// Create Terminal component
	const terminal = Terminal(themeVars);
	app.appendChild(terminal);
}

// Terminal component
function Terminal(themeVars) {
	const terminal = createElement("div", { id: "terminal" });

	// Other components and logic...

	// Create Window component
	const window = Window(themeVars);
	terminal.appendChild(window);

	// Other components and logic...

	return terminal;
}

// Window component
function Window(themeVars) {
	const window = createElement("div", { id: "window" });

	// Other components and logic...

	return window;
}

// Field component (Class converted to function for simplicity)
function Field(themeVars) {
	const field = createElement("div", {
		id: "field",
		class: themeVars.app.backgroundColor === "#333444" ? "dark" : "light"
	});

	// Other components and logic...

	return field;
}

// Text component
function Text(input, isCommand, isError, hasBuffer) {
	const textDiv = createElement("div");

	// Other components and logic...

	return textDiv;
}

// MultiText component
function MultiText(input, isError, hasBuffer) {
	const multiTextDiv = createElement("div");

	// Other components and logic...

	return multiTextDiv;
}

// UserText component
function UserText(input, cursorTheme) {
	const userTextDiv = createElement("div");

	// Other components and logic...

	return userTextDiv;
}

// Render the App component
App();
