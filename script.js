var D={
a:'<span class="tag">Critique</span>Sans préavis de 3 mois par lettre recommandée, le contrat repart pour 12 mois. Un simple oubli peut coûter une année de loyer. Clause potentiellement abusive : à comparer au Code de la consommation.',
b:'<span class="tag">Critique</span>Un départ anticipé coûterait 30 % de pénalité. Proposition : « Pourriez-vous supprimer cette pénalité avant la signature ? »',
c:'<span class="tag">Vigilance</span>Ces frais sont perdus d’avance. Demande à quoi ils correspondent et s’ils peuvent être réduits.',
d:'<span class="tag t">Conforme</span>Rien à signaler : cette clause respecte le cadre habituel.'
};
var s=document.getElementById("say"),b=document.querySelectorAll(".cl");
b.forEach(function(x){x.setAttribute("aria-pressed","false");x.addEventListener("click",function(){
b.forEach(function(y){y.setAttribute("aria-pressed","false")});
x.setAttribute("aria-pressed","true");s.innerHTML=D[x.dataset.k];});});
