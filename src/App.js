import Header from "./components/Header";
import Menu from "./components/Menu";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";


export default function App() {
return (
<div className="app">
<Header />
<main>
<Menu />
<About />
<Contact />
</main>
<Footer />
</div>
);
}