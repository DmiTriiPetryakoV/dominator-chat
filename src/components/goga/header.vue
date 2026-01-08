<template>
    <header id="headerBox">
        <div id="boxLogo">
            <div class="logo-dc">
                <span>DC</span>
            </div>
            <div class="logo-text">
                <h1>Dominant Chat</h1>
                <p class="tagline">Dominate your conversations</p>
            </div>
            <div id="burger" @click="toggleMenu" :class="{ 'active': isMenuOpen }">
                <span class="burger-child"></span>
                <span class="burger-child"></span>
                <span class="burger-child"></span>
            </div>
        </div>
            
        <nav id="nav">
            <div class="section-link">
                <a class="link">Возможности</a>
                <a class="link">О проекте</a>
            </div>
            <div class="box-btn">
                <button class="btn-reg" id="btn-vhod">Войти</button>
                <button class="btn-reg">Зарегистрироваться</button>
            </div>
        </nav>
        <div class="mobile-menu" :class="{ 'open': isMenuOpen }">
            <div class="mobile-menu-content">
                <a class="mobile-link" @click="closeMenu">Возможности</a>
                <a class="mobile-link" @click="closeMenu">О проекте</a>
                <button class="mobile-btn" id="mobile-login" @click="closeMenu">Войти</button>
                <button class="mobile-btn primary" @click="closeMenu">Зарегистрироваться</button>
            </div>
        </div>
    </header>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
    isMenuOpen.value = false
}
</script>

<style scoped>
#headerBox{
    width:100%;
    height:100%;
    display:grid;
    grid-template-columns:25% 75%;
    align-content:flex-end;
    justify-items:center;
    background-color:transparent;
    position:relative;
    gap:5rem;
    overflow:hidden;
}
#headerBox::after{
    content:'';
    width:100%;
    height:1px;
    background-color:var(--border);
    top:50;
    bottom:0;
    position:absolute;
}
#nav{
    width:100%;
    height:5rem;
    background-color:transparent;
    display:flex;
    grid-column:2;
    justify-content:center;
    align-items:center;
    flex-direction:row;
    font-size:1.1rem;
    color:var(--text);
    gap:1rem;
}
#boxLogo{
    width:100%;
    height:100%;
    display:flex;
    justify-content:flex-start;
    align-items:center;
    gap:1rem;
    position: relative;
}
.logo-dc {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 24px;
    font-weight: 800;
    font-family: 'Segoe UI', Arial, sans-serif;
    box-shadow: 
        0 4px 15px rgba(106, 17, 203, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    cursor: pointer;
    transition: all 0.3s ease;
    user-select: none;
    margin-left:1rem;
}

.logo-dc:hover {
    transform: scale(1.05) rotate(5deg);
    box-shadow: 
        0 6px 20px rgba(106, 17, 203, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.logo-dc:active {
    transform: scale(0.98) rotate(-2deg);
}
.box-btn{
    width:40%;
    height:100%;
    display:flex;
    justify-content:center;
    align-items:center;
    gap:2rem;
    font-family: 'Inter', sans-serif !important;
}
.btn-reg{
    padding:0.8rem;
    width:10rem;
    border-radius:1.7rem;
    font-size:0.8rem;
    border:0;
    color:var(--text);
    background:linear-gradient(205deg , var(--accent) 30% , var(--secondary) 100%);
    border:2px solid transparent;
    font-family: 'Inter', sans-serif !important;
    transition:all 0.3s ease;
    position: relative;
    overflow: hidden;
}
.btn-reg::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(255, 255, 255, 0.2), 
        transparent);
    transition: left 0.6s;
}

.btn-reg:hover::before {
    left: 100%;
}

.btn-reg:hover {
    cursor: pointer;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(106, 17, 203, 0.4);
}

#btn-vhod{
    width:6rem;
    background:transparent;
    border:2px solid var(--text);
}

#btn-vhod:hover{
    border-color: var(--accent);
    color: var(--accent);
}
.section-link{
    width:55%;
    height:100%;
    display:flex;
    justify-content:flex-end;
    align-items:center;
    gap:5rem;
    font-size:1rem;
}
.logo-text h1 {
    font-size: 1.5rem;
    font-weight: 800;
    background: linear-gradient(90deg, var(--accent), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin: 0;
    letter-spacing:0.2px;
}
.logo-text .tagline {
    font-size: 0.75rem;
    color: #8a8aa3;
    margin: 0;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
}
.link{
    transition:color 0.3s ease;
    position:relative;
    display:inline-block;
    padding-bottom: 4px;
    text-decoration:none;
}

.link:hover{
    color:var(--accent);
    cursor: pointer;
}

.link::after{
    content:'';
    position:absolute;
    bottom:-2px;
    left:0;
    width:0;
    height:2px;
    background-color:var(--accent);
    transition:width 0.3s ease;
}
.link:hover::after{
    width:100%;
}
#burger {
    display: none;
    flex-direction: column;
    justify-content: space-between;
    width: 30px;
    height: 24px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    margin-left: auto;
    margin-right: 1rem;
    position: relative;
    z-index: 1000;
}

.burger-child {
    display: block;
    width: 100%;
    height: 3px;
    background-color: var(--text);
    border-radius: 2px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform-origin: center;
}
#burger.active .burger-child:nth-child(1) {
    transform: rotate(45deg) translate(6px, 6px);
    background-color: var(--accent);
}

#burger.active .burger-child:nth-child(2) {
    opacity: 0;
    transform: translateX(-10px);
}

#burger.active .burger-child:nth-child(3) {
    transform: rotate(-45deg) translate(6px, -6px);
    background-color: var(--accent);
}
.mobile-menu {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 0;
    background: var(--background);
    z-index: 999;
    overflow: hidden;
    transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    justify-content: center;
}

.mobile-menu.open {
    height: 100vh;
}

.mobile-menu-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding: 2rem;
    width: 100%;
    max-width: 400px;
}

.mobile-link {
    color: var(--text);
    font-size: 1.5rem;
    text-decoration: none;
    padding: 0.5rem 0;
    position: relative;
    cursor: pointer;
    transition: color 0.3s ease;
    width: 100%;
    text-align: center;
}

.mobile-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--secondary));
    transition: width 0.3s ease;
}

.mobile-link:hover {
    color: var(--accent);
}

.mobile-link:hover::after {
    width: 80%;
}

.mobile-btn {
    width: 100%;
    padding: 1rem;
    border-radius: 2rem;
    border: none;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 1rem;
}

.mobile-btn {
    background: transparent;
    border: 2px solid var(--border);
    color: var(--text);
}

.mobile-btn.primary {
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    color: white;
    border: none;
}

.mobile-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(106, 17, 203, 0.3);
}
@media(max-width: 1356px){
    .section-link{
    width:55%;
    height:100%;
    display:flex;
    justify-content:flex-end;
    align-items:center;
    gap:4rem;
    font-size:0.9rem;
}
#headerBox{
    grid-template-columns:40% 60%;
    gap:0;
}

}
@media(max-width: 1156px){
    #headerBox{
        grid-template-columns: 1fr;
        grid-template-rows: 70px;
        gap: 0;
    }
    
    .logo-dc {
        width: 50px;
        height: 50px;
        font-size: 20px;
        margin-left: 0.5rem;
    }
    
    .logo-text h1 {
        font-size: 1.3rem;
        font-weight: 900;
    }
    
    .logo-text .tagline {
        font-size: 0.7rem;
        font-weight: 800;
    }
    
    .section-link{
        display:none;
    }
    .box-btn{
        display:none;
    }    
    #burger {
        display: flex;
    }
    
    #boxLogo {
        justify-content: space-between;
        padding: 0 1rem;
    }
}
@media(max-width: 675px){
    #headerBox{
    grid-template-columns:95% 5%;
}

}
@media(max-width: 435px){
    .logo-text h1 {
        font-size: 1.45rem;
    }
    
    .logo-text .tagline {
        font-size: 0.65rem;
    }
    
    .mobile-menu-content {
        gap: 1.3rem;
    }
    
    .mobile-link {
        font-size: 1.3rem;
    }
        .logo-dc {
        width: 50px;
        height: 50px;
        font-size: 20px;
    }
    #headerBox{
    grid-template-columns:95% 5%;
}
}
@media(max-width: 385px){
    .logo-text h1 {
        font-size: 1.3rem;
    }
    
    .logo-text .tagline {
        font-size: 0.6rem;
    }
    
    .mobile-menu-content {
        gap: 1.3rem;
    }
    
    .mobile-link {
        font-size: 1.3rem;
    }
        .logo-dc {
        width: 50px;
        height: 50px;
        font-size: 20px;
        margin-left: 0.1rem;
    }
    #headerBox{
    grid-template-columns:100% 0%;
}
}
</style>