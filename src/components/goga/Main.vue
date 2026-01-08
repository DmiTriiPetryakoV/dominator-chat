<template>
    <div class="mainBox">
        <div class="boxInfo">
            <div class="boxTitle">
                <h1 class="title">
                    <span class="titleLine">DOMINATE</span>
                    <span class="titleLine">YOUR</span>
                    <span class="titleLine-gradient">CONVERSATIONS</span>
                </h1>
                <p class="tagline">
                    Мессенджер с нулевой задержкой и военным шифрованием
                </p>
            </div>
            <div class="card-box">
                <div class="card">0 Пользователей</div>
                <div class="card">Задержка в 0 MS</div>
                <div class="card">Полностью Бесплатный</div>
                <div class="card">Молодые разработчики</div>
            </div>
            <div class="btn-container">
                <button class="btn-download">Установить</button>
            </div>
        </div>
        <div class="boxChat">
            <div class="chat-wrapper">
                <div class="chat-header">
                    <div class="chat-header-left">
                        <div class="chat-avatar"></div>
                        <div class="chat-title">
                            <span class="chat-name">DominantChat</span>
                            <span class="chat-status">Онлайн · 2 собеседника</span>
                        </div>
                    </div>
                    <div class="chat-header-right">
                        <span class="chat-dot"></span>
                        <span class="chat-dot"></span>
                        <span class="chat-dot"></span>
                    </div>
                </div>

                <div class="chat-body">
                    <div class="message-row incoming">
                        <div class="message-avatar">Г</div>
                        <div class="message-bubble">
                            <div class="message-top">
                                <span class="message-name">{{name}}</span>
                                <span class="message-time">10:21</span>
                            </div>
                            <p class="message-text">Привет! Как дела? Уже поставил DominantChat?</p>
                        </div>
                    </div>

                    <div class="message-row outgoing">
                        <div class="message-bubble">
                            <div class="message-top">
                                <span class="message-name">{{name2}}</span>
                                <span class="message-time">10:22</span>
                            </div>
                            <p class="message-text">
                                Да! Скачал вчера — скорость огонь, задержка вообще не чувствуется.
                            </p>
                        </div>
                    </div>

                    <div class="message-row incoming">
                        <div class="message-avatar">Г</div>
                        <div class="message-bubble">
                            <div class="message-top">
                                <span class="message-name">{{name}}</span>
                                <span class="message-time">10:23</span>
                            </div>
                            <p class="message-text">
                                Круто! Тогда сегодня вечером соберём созвон и протестим «по‑жёсткому».
                            </p>
                        </div>
                    </div>

                    <div class="message-row outgoing">
                        <div class="message-bubble">
                            <div class="message-top">
                                <span class="message-name">{{name2}}</span>
                                <span class="message-time">10:24</span>
                            </div>
                            <p class="message-text">
                                Без проблем, я уже перекинул всех в DominantChat. Пора доминировать в чатах.
                            </p>
                        </div>
                    </div>
                 <div class="message-row outgoing" v-for="(message,index) in userMessageMassiv" :key="index">
                        <div class="message-bubble">
                            <div class="message-top">
                                <span class="message-name">{{name2}}</span>
                                <span class="message-time">10:24</span>
                            </div>
                            <p class="message-text">
                               {{message}}
                            </p>
                        </div>
                    </div>
                </div>

                <div class="chat-input">
                    <input
                        class="chat-field"
                        type="text"
                        placeholder="Напишите сообщение..."
                        v-model="userMessage"
                        @keyup.enter='addUserMessage()'
                    >
                    <button class="chat-send" @clickr="addUserMessage">Отправить</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
const name2 = ref('Steve')
const name = ref('Jonh')

const userMessage = ref('')
const userMessageMassiv = ref([])

function addUserMessage(){
    if(userMessage.value.trim()){
        userMessageMassiv.value.push(userMessage.value)
        userMessage.value = ''
    } 
    
    
}

</script>

<style scoped>
.mainBox {
    width: 100%;
    height: 100vh;
    max-height: auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    background: var(--background);
    overflow: hidden;
    justify-items: flex-end;
    align-content: flex-start;
}

.boxInfo {
    width: 95%;
    height: 100%;
    display: flex;
    flex-direction: column;
    grid-column: 1;
    overflow: hidden;
    justify-content: flex-start;
    align-items: center;
    gap: 1.5rem;
    margin-top: 3rem;
}

.boxTitle {
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding-top: 1rem;
}

.title {
    color: var(--text);
    display: flex;
    flex-direction: column;
    gap: 0;
    line-height: 0.85;
    margin: 0 0 1.5rem 0;
}

.titleLine {
    font-size: 4.5rem;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: -1px;
    line-height: 0.9;
    opacity: 0;
    font-family: 'Inter', sans-serif;
    animation: slideIn 0.8s forwards;
}

.titleLine:nth-child(1) {
    animation-delay: 0.1s;
}

.titleLine:nth-child(2) {
    animation-delay: 0.3s;
}

.titleLine-gradient {
    font-size: 5rem;
    font-weight: 900;
    background: linear-gradient(90deg, var(--accent), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -1.5px;
    line-height: 0.9;
    position: relative;
    opacity: 0;
    animation: slideIn 0.8s 0.5s forwards;
}

.tagline {
    font-size: 1.3rem;
    color: var(--border);
    font-weight: 500;
    line-height: 1.4;
    margin-top: 1.5rem;
    max-width: 80%;
    opacity: 0;
    animation: fadeIn 1s 0.8s forwards;
    font-family: 'Inter', sans-serif;
}

.card-box {
    width: 100%;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    padding-top: 2rem;
    flex-wrap: wrap;
}

.card {
    width: 8.5rem;
    height: 5rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.3s ease;
    cursor: pointer;
    opacity: 0;
    font-size: 0.9rem;
    text-align: center;
    color: var(--text);
    animation: scaleIn 0.5s forwards;
    font-family: 'Inter', sans-serif;
}

.card:nth-child(1) {
    animation-delay: 0.9s;
}

.card:nth-child(2) {
    animation-delay: 1.0s;
}

.card:nth-child(3) {
    animation-delay: 1.1s;
}

.card:nth-child(4) {
    animation-delay: 1.2s;
}

.card:hover {
    transform: translateY(-5px);
    border-color: var(--accent);
    box-shadow: 0 10px 20px rgba(106, 17, 203, 0.2);
    background: rgba(106, 17, 203, 0.1);
}

.btn-container {
    width: 100%;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top: 1rem;
}

.btn-download {
    width: 25rem;
    height: 4rem;
    color: var(--text);
    background: linear-gradient(90deg, var(--accent), var(--secondary));
    border: none;
    border-radius: 2rem;
    font-size: 1.2rem;
    font-weight: 600;
    font-family: 'Inter', sans-serif;
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0;
    animation: fadeIn 1s 1.3s forwards;
    box-shadow: 0 4px 15px rgba(106, 17, 203, 0.3);
}

.btn-download:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(106, 17, 203, 0.4);
}

.boxChat {
    width: 100%;
    height: 110%;
    grid-column: 2;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding-right: 6rem;
    margin-top: 1rem;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-20px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes scaleIn {
    from {
        opacity: 0;
        transform: scale(0.8);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

@media (max-width: 1480px) {
    .titleLine {
        font-size: 3.6rem;
    }

    .titleLine-gradient {
        font-size: 3.8rem;
    }

    .card {
        width: 7rem;
        height: 4.3rem;
        font-size: 0.75rem;
    }

    .boxInfo {
        padding: 1rem;
    }

    .boxChat {
        padding-right: 3rem;
    }

    .chat-wrapper {
        max-width: 380px;
        height: 75%;
    }
}

@media (max-width: 1224px) {
    .boxInfo {
        grid-column: 1;
        grid-row: 1;
    }

    .boxTitle {
        height: 40%;
        padding-top: 2rem;
        padding-bottom: 0.5rem;
    }

    .card-box {
        height: 25%;
        padding: 1rem 0;
        gap: 1rem;
    }

    .btn-container {
        height: 15%;
        padding: 1rem 0;
    }

    .titleLine {
        font-size: 3.3rem;
    }

    .titleLine-gradient {
        font-size: 3.6rem;
    }

    .tagline {
        font-size: 1rem;
        max-width: 90%;
        margin: 1%;
    }

    .btn-download {
        width: 22rem;
        height: 3.5rem;
        font-size: 1.1rem;
    }

    .chat-wrapper {
        max-width: 90%;
        height: 85%;
        margin-bottom: 0;
    }
    .boxChat{
        margin:0;
    }
        .chat-wrapper {
        max-width: 100%;
        width: 90%;
        height: 90%;
        min-height: 450px;
        max-height: none;
        margin-bottom:0;
        margin-top: 0;
    }
}

@media (max-width: 1068px) {
    .mainBox {
        grid-template-columns: 1fr;
        grid-template-rows: auto auto;
        height: auto;
        min-height: 100vh;
        overflow-y: auto;
    }

    .boxInfo {
        grid-column: 1;
        grid-row: 1;
        width: 100%;
        height: auto;
        padding: 2rem 1.5rem;
        margin-top: 0;
        gap: 1rem;
    }

    .boxTitle {
        height: auto;
        padding-top: 1rem;
        padding-bottom: 1rem;
    }

    .titleLine {
        font-size: 3.4rem;
    }

    .titleLine-gradient {
        font-size: 3.1rem;
    }

    .tagline {
        font-size: 1.1rem;
        max-width: 100%;
        margin-top: 0.5rem;
    }

    .card-box {
        height: auto;
        padding: 1rem 0;
        gap: 1rem;
        margin: 0.5rem 0;
    }

    .card {
        width: 8.5rem;
        height: 4.5rem;
        font-size: 0.8rem;
    }

    .btn-container {
        height: auto;
        padding: 1rem 0;
    }

    .btn-download {
        width: 25rem;
        height: 3.5rem;
        font-size: 1rem;
        margin: 0.5rem 0;
    }
    .boxChat {
        grid-column: 1;
        grid-row: 2;
        width: 100%;
        height: auto;
        min-height: 60vh;
        padding: 1rem 1.5rem 2rem;
        margin-top: 0;
        justify-content: center;
        align-items: flex-start;
    }

    .chat-wrapper {
        max-width: 100%;
        width: 100%;
        height: 100%;
        min-height: 500px;
        max-height: none;
        margin-bottom: 0;
        margin-top: 0;
    }
}

@media (max-width: 680px) {
    .mainBox {
        padding: 0;
    }
    
    .boxInfo {
        padding: 0.5rem;
        gap: 0.75rem;
    }

    .boxTitle {
        height: auto;
        padding-top: 0;
        padding-bottom: 0;
    }

    .titleLine {
        font-size: 2.2rem;
        letter-spacing: -0.5px;
        margin-bottom: 0.5rem;
    }

    .titleLine-gradient {
        font-size: 2.4rem;
        letter-spacing: -0.5px;
    }

    .tagline {
        font-size: 0.9rem;
        margin-top: 0;
        max-width: 95%;
    }

    .card-box {
        height: auto;
        gap: 0.5rem;
        padding: 0.25rem 0;
        margin: 0;
    }

    .card {
        width: 7rem;
        height: 3.5rem;
        font-size: 0.75rem;
        border-radius: 15px;
    }

    .btn-container {
        height: auto;
        padding: 0.25rem 0;
    }

    .btn-download {
        width: 18rem;
        height: 3rem;
        font-size: 0.95rem;
        border-radius: 1.5rem;
        margin: 0;
    }

    .boxChat {
        padding: 0.5rem;
        min-height: 55vh;
    }

    .chat-wrapper {
        height: 100%;
        border-radius: 1.2rem;
        min-height: 450px;
        padding: 0;
    }

    .chat-header {
        padding: 0.6rem 0.8rem;
    }

    .chat-avatar {
        width: 2rem;
        height: 2rem;
    }

    .chat-name {
        font-size: 0.8rem;
    }

    .chat-status {
        font-size: 0.65rem;
    }

    .chat-body {
        padding: 0.6rem;
    }

    .message-avatar {
        width: 1.8rem;
        height: 1.8rem;
        font-size: 0.8rem;
    }

    .message-bubble {
        padding: 0.5rem 0.6rem 0.4rem;
    }

    .message-name {
        font-size: 0.7rem;
    }

    .message-time {
        font-size: 0.6rem;
    }

    .message-text {
        font-size: 0.75rem;
    }

    .chat-input {
        padding: 0.6rem;
    }

    .chat-field {
        height: 2.2rem;
        font-size: 0.75rem;
        padding: 0 0.8rem;
    }

    .chat-send {
        height: 2.2rem;
        padding: 0 1rem;
        font-size: 0.75rem;
    }
}

@media (max-width: 480px) {
    .boxInfo {
        padding: 1.5rem;
        gap: 0.7rem;
    }
    
    .titleLine {
        font-size: 2.1rem;
        margin-bottom: 0.65rem;
    }

    .titleLine-gradient {
        font-size: 2rem;
    }

    .tagline {
        font-size: 0.9rem;
        padding: 0 0.5rem;
    }

    .card-box {
        gap: 0.4rem;
        padding: 0.1rem 0;
    }

    .card {
        width: calc(50% - 0.4rem);
        max-width: 6.5rem;
        height: 3.2rem;
        font-size: 0.7rem;
    }

    .btn-download {
        width: 17rem;
        height: 2.8rem;
        font-size: 0.9rem;
    }

    .boxChat {
        padding: 0.25rem;
    }
    
    .chat-wrapper {
        min-height: 500px;
        margin-top:3rem;
    }
    
    .message-row {
        max-width: 90%;
    }
}

@media (max-width: 360px) {
    .boxInfo {

        gap: 1.5rem;
    }
    
    .boxTitle {
        padding: 0;
    }
    
    .title {
        margin: 0 0 0.25rem 0;
    }
    
    .titleLine {
        font-size: 1.7rem;
        margin: 0;
    }
    
    .titleLine-gradient {
        font-size: 1.8rem;
    }
    
    .tagline {
        font-size: 0.8rem;
        margin: 0;
        padding: 0 0.25rem;
    }
    
    .card-box {
        gap: 0.55rem;
        padding: 0;
        
    }
    
    .card {
        width: calc(50% - 0.25rem);
        height: 3rem;
        font-size: 0.65rem;
        border-radius: 12px;
    }
    
    .btn-container {
        padding: 0;
    }
    
    .btn-download {
        width: 16rem;
        height: 2.7rem;
        font-size: 0.85rem;
        border-radius: 1.3rem;
    }
    
    .boxChat {
        padding: 0;
        min-height: 50vh;
    }
    
    .chat-wrapper {
        border-radius: 1rem;
        min-height: 380px;
    }
    
    .chat-header {
        padding: 0.5rem;
    }
    
    .chat-avatar {
        width: 1.8rem;
        height: 1.8rem;
    }
    
    .chat-name {
        font-size: 0.75rem;
    }
    
    .chat-status {
        font-size: 0.6rem;
    }
    
    .chat-body {
        padding: 0.5rem;
    }
    
    .message-avatar {
        width: 1.6rem;
        height: 1.6rem;
        font-size: 0.75rem;
    }
    
    .message-bubble {
        padding: 0.4rem 0.5rem 0.35rem;
        border-radius: 0.8rem;
    }
    
    .message-name {
        font-size: 0.65rem;
    }
    
    .message-time {
        font-size: 0.55rem;
    }
    
    .message-text {
        font-size: 0.7rem;
        line-height: 1.25;
    }
    
    .chat-input {
        padding: 0.5rem;
    }
    
    .chat-field {
        height: 2rem;
        font-size: 0.7rem;
        padding: 0 0.7rem;
    }
    
    .chat-send {
        height: 2rem;
        padding: 0 0.8rem;
        font-size: 0.7rem;
    }
}

@media (max-width: 768px) and (orientation: landscape) {
    .mainBox {
        grid-template-rows: auto auto;
        padding: 0;
    }

    .boxInfo {
        padding: 0.5rem;
        gap: 0.25rem;
    }

    .boxTitle {
        padding: 0;
    }

    .titleLine {
        font-size: 2rem;
        margin-bottom: 0;
    }

    .titleLine-gradient {
        font-size: 2.2rem;
    }

    .tagline {
        font-size: 0.85rem;
        margin: 0;
    }

    .card-box {
        padding: 0;
        gap: 0.5rem;
    }

    .card {
        width: 6.5rem;
        height: 3rem;
        font-size: 0.7rem;
    }

    .btn-download {
        height: 2.5rem;
        font-size: 0.85rem;
        margin: 0;
    }

    .boxChat {
        padding: 0.25rem;
        min-height: 45vh;
    }

    .chat-wrapper {
        height: 100%;
        min-height: 300px;
    }
}

.chat-wrapper {
    width: 100%;
    max-width: 420px;
    height: 80%;
    max-height: 600px;
    background: linear-gradient(145deg, rgba(10, 10, 20, 0.95), rgba(20, 20, 40, 0.95));
    border-radius: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    backdrop-filter: blur(14px);
    position: relative;
    flex-shrink: 0;
}

.chat-wrapper::before {
    content: "";
    position: absolute;
    inset: -2px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    -webkit-mask:
        linear-gradient(#000 0 0) content-box,
        linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0.8;
}

.chat-header {
    position: relative;
    z-index: 1;
    padding: 1.1rem 1.2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.chat-header-left {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.chat-avatar {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    box-shadow: 0 0 14px rgba(106, 17, 203, 0.7);
}

.chat-title {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
}

.chat-name {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--text);
}

.chat-status {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.55);
}

.chat-header-right {
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.chat-dot {
    width: 0.28rem;
    height: 0.85rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
}

.chat-body {
    position: relative;
    z-index: 1;
    flex: 1;
    padding: 1.1rem 1.1rem 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    overflow-y: auto;
}

.chat-body::-webkit-scrollbar {
    width: 4px;
}

.chat-body::-webkit-scrollbar-track {
    background: transparent;
}

.chat-body::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 999px;
}

.message-row {
    display: flex;
    gap: 0.55rem;
    max-width: 85%;
    align-items: flex-start;
}

.message-row.incoming {
    align-self: flex-start;
}

.message-row.outgoing {
    align-self: flex-end;
    flex-direction: row-reverse;
}

.message-avatar {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    border: 2px solid rgba(255, 255, 255, 0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    font-weight: 600;
    color: var(--text);
    flex-shrink: 0;
}

.message-bubble {
    position: relative;
    padding: 0.65rem 0.75rem 0.55rem;
    border-radius: 0.9rem;
    background: rgba(20, 20, 45, 0.9);
    border: 1px solid rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(18px);
}

.message-row.outgoing .message-bubble {
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    border: none;
    box-shadow: 0 0 22px rgba(106, 17, 203, 0.6);
}

.message-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.25rem;
}

.message-name {
    font-size: 0.78rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.8);
}

.message-time {
    font-size: 0.7rem;
    color: rgba(255, 255, 255, 0.55);
}

.message-text {
    font-size: 0.82rem;
    line-height: 1.3;
    color: rgba(255, 255, 255, 0.9);
}

.chat-input {
    position: relative;
    z-index: 1;
    padding: 0.8rem 0.9rem 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.1));
}

.chat-field {
    flex: 1;
    height: 2.6rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(8, 8, 20, 0.95);
    padding: 0 1rem;
    outline: none;
    color: var(--text);
    font-size: 0.85rem;
    font-family: 'Inter', sans-serif;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.chat-field::placeholder {
    color: rgba(255, 255, 255, 0.45);
}

.chat-field:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 1px rgba(106, 17, 203, 0.6);
    background: rgba(10, 10, 25, 0.98);
}

.chat-send {
    flex-shrink: 0;
    height: 2.6rem;
    padding: 0 1.3rem;
    border-radius: 999px;
    border: none;
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    color: var(--text);
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 18px rgba(106, 17, 203, 0.5);
    transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;
}

.chat-send:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 22px rgba(106, 17, 203, 0.65);
    filter: brightness(1.05);
}

.chat-send:active {
    transform: translateY(0);
    box-shadow: 0 5px 12px rgba(106, 17, 203, 0.4);
}
</style>