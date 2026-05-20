import logoImg from '../assets/quiz-logo.png'


export default function Header() {
    return <header>
        <img src={logoImg} alt='logo img' />
        <h1>React Quize</h1>
    </header>
}