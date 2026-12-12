const scenarios = {
 instagram: {
  name:"Alerta de Instagram",
  message:"Sua conta recebeu uma denúncia. Para evitar uma possível suspensão, confira imediatamente este aviso por meio do link enviado. Você tem poucas horas para agir.",
  question:"Qual é a atitude mais segura diante dessa mensagem?",
  answers:[
   ["Abrir o link e informar meus dados para evitar a suspensão.",false,"Não. Mensagens com urgência e ameaça de bloqueio são um sinal comum de engenharia social. Nunca informe credenciais em links recebidos."],
   ["Ignorar o link e verificar alertas diretamente no aplicativo oficial.",true,"Correto. Acesse o aplicativo por conta própria e confira a área oficial de segurança. Não use o link da mensagem."],
   ["Encaminhar a mensagem para amigos perguntando se é verdadeira.",false,"Isso pode espalhar o link. Não encaminhe; verifique pelo canal oficial e denuncie a mensagem suspeita."]
  ],
  tip:"Desconfie de urgência, ameaças e links que prometem resolver problemas de conta. Confira alertas dentro do app oficial."
 },
 whatsapp: {
  name:"Alerta de WhatsApp",
  message:"Você recebeu uma mensagem fictícia dizendo que sua conta precisa ser validada e pedindo que compartilhe um código de seis dígitos recebido por SMS.",
  question:"O que você deve fazer com um código de verificação?",
  answers:[
   ["Enviar o código para o contato que está ajudando.",false,"Nunca compartilhe. Um código de verificação pode permitir que outra pessoa registre sua conta em outro aparelho."],
   ["Publicar o código para confirmar que a conta é minha.",false,"Códigos de verificação são secretos. Não os publique nem envie a ninguém."],
   ["Não compartilhar o código e ativar a confirmação em duas etapas.",true,"Correto. Mantenha o código privado e ative a confirmação em duas etapas nas configurações oficiais."]
  ],
  tip:"Nunca compartilhe códigos de registro ou PIN. Ative a confirmação em duas etapas e proteja também o e-mail associado."
 }
};
const $ = s => document.querySelector(s);
let results = JSON.parse(localStorage.getItem("cybertest-results") || "{}");
let current = null;
function renderReport(){
 const vals=Object.values(results), done=vals.length, correct=vals.filter(x=>x.correct).length;
 $("#score").textContent=done?Math.round(correct/done*100):"—";
 $("#report-title").textContent=done===2?"Treinamento concluído":done?"Seu progresso está registrado":"Comece seu primeiro teste";
 $("#report-desc").textContent=done===2?"Você concluiu os dois cenários. Revise as recomendações e mantenha suas contas protegidas.":done?"Continue o segundo cenário para completar seu diagnóstico educativo.":"Conclua um cenário para visualizar seu desempenho e receber recomendações personalizadas.";
 $("#progress").style.width=(done/2*100)+"%";
 $("#completed").textContent=`${done} de 2 cenários concluídos`;
 $("#accuracy").textContent="Aproveitamento: "+(done?Math.round(correct/done*100)+"%":"—");
 $("#history").innerHTML=Object.entries(scenarios).map(([id,s])=>`<div class="history-item"><span>${s.name}</span><b>${results[id]?(results[id].correct?"ACERTO":"REVER"): "PENDENTE"}</b></div>`).join("");
}
function openScenario(id){
 current=id; const s=scenarios[id]; const content=$("#quiz-content");
 content.innerHTML=`<div class="eyebrow">CENÁRIO / ${id.toUpperCase()}</div><h2 id="modal-title">${s.name}</h2><p>Leia a situação fictícia e escolha a resposta mais segura. Este exercício não abre sites externos nem solicita dados pessoais.</p><div class="message-box"><small>MENSAGEM FICTÍCIA • EXEMPLO DE TREINAMENTO</small><p>${s.message}</p></div><h3 style="font-size:15px">${s.question}</h3><div class="answers">${s.answers.map((a,i)=>`<button class="answer" data-answer="${i}">${a[0]}</button>`).join("")}</div><div id="feedback"></div><div class="disclaimer">AMBIENTE EDUCATIVO • NÃO INSIRA SENHAS, CÓDIGOS OU INFORMAÇÕES REAIS.</div>`;
 content.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>chooseAnswer(Number(btn.dataset.answer))));
 $("#modal").classList.add("open");$("#modal").setAttribute("aria-hidden","false");
}
function chooseAnswer(i){
 const s=scenarios[current], a=s.answers[i], feedback=$("#feedback");
 document.querySelectorAll(".answer").forEach(b=>b.disabled=true);
 feedback.innerHTML=`<div class="feedback ${a[1]?"":"bad"}"><strong>${a[1]?"✓ Boa decisão!":"⚠ Atenção!"}</strong><br>${a[2]}<br><br><strong>Dica:</strong> ${s.tip}</div><button class="btn modal-action" id="finish">${results[current]?"Fechar":"Salvar resultado"} <b>→</b></button>`;
 $("#finish").addEventListener("click",()=>{
  results[current]={correct:a[1],date:new Date().toISOString()};
  localStorage.setItem("cybertest-results",JSON.stringify(results));renderReport();closeModal();
 });
}
function closeModal(){$("#modal").classList.remove("open");$("#modal").setAttribute("aria-hidden","true");}
document.querySelectorAll("[data-scenario]").forEach(b=>b.addEventListener("click",()=>openScenario(b.dataset.scenario)));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#reset").addEventListener("click",()=>{if(confirm("Deseja apagar o histórico salvo neste navegador?")){results={};localStorage.removeItem("cybertest-results");renderReport()}});
renderReport();