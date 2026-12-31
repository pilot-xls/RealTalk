// Cada bloco reúne trocas compatíveis do mesmo episódio e tempo verbal.
// As quatro primeiras iniciam a conversa, as quatro seguintes desenvolvem-na e as últimas encerram-na.
// O asterisco identifica a palavra a praticar na resposta.
const scripts=[
`Amigo|A espera em Lisboa|A mala em Dublin|A viagem sem bagagem|A chegada da mala
How was your flight to Lisbon?|Como correu o voo para Lisboa?|Fine, but my *bag didn't arrive.|Bem, mas a minha mala não chegou.
What went wrong in Lisbon?|O que correu mal em Lisboa?|My *suitcase never came out.|A minha mala nunca apareceu no tapete.
Did everything go smoothly at the airport?|Correu tudo bem no aeroporto?|No, I had a *problem with my luggage.|Não, tive um problema com a bagagem.
How did your holiday start?|Como começaram as férias?|I landed in Lisbon *without my bag.|Aterrei em Lisboa sem a mala.
Did you find out where it was?|Descobriste onde estava?|Yes, it was *still in Dublin.|Sim, ainda estava em Dublin.
Who did you speak to?|Com quem falaste?|I spoke to the *staff at the baggage desk.|Falei com o pessoal do balcão de bagagem.
Did anyone help you?|Alguém te ajudou?|Yes, they *checked the system for me.|Sim, consultaram o sistema por mim.
What did the airline tell you?|O que te disse a companhia aérea?|My bag hadn't *left Dublin.|A minha mala não tinha saído de Dublin.
How long were you without it?|Quanto tempo estiveste sem ela?|Nearly *three days.|Quase três dias.
Where did you finally get it back?|Onde acabaste por recuperá-la?|At the *bus station.|Na estação de autocarros.
Did it spoil your trip?|Isso estragou-te a viagem?|It was hard. I only had four *days there.|Foi complicado. Só tinha quatro dias lá.
Did they bring it to you?|Levaram-ta até ti?|No, I had to pick it up *myself.|Não, tive de ir buscá-la pessoalmente.`,
`Assistente|Comunicar a falta da mala|Identificar o voo|Pedir notícias ao balcão|Localizar uma mala
How can I help you today?|Em que posso ajudar?|I can't find my *suitcase.|Não encontro a minha mala.
Are you here about a missing bag?|Veio por causa de uma mala desaparecida?|Yes, my *luggage isn't here.|Sim, a minha bagagem não está cá.
Is everything all right?|Está tudo bem?|No, my bag is *missing.|Não, falta-me uma mala.
Do you need help with your bags?|Precisa de ajuda com as malas?|Yes, I'm *waiting for a suitcase.|Sim, estou à espera de uma mala.
Where are you coming from?|De onde vem?|I'm on the *flight from Dublin.|Venho no voo de Dublin.
Which flight is it?|Qual é o voo?|It's the flight from *Dublin.|É o voo de Dublin.
Is Dublin your departure airport?|O seu aeroporto de partida é Dublin?|Yes, that's where my *journey starts.|Sim, é lá que começa a minha viagem.
Can you tell me your route?|Pode dizer-me o percurso?|It's Dublin to *Lisbon.|De Dublin para Lisboa.
The system shows your bag in Dublin.|O sistema indica que a mala está em Dublin.|Is there a *number I can call?|Há algum número para onde possa ligar?
Your bag is still in Dublin.|A mala ainda está em Dublin.|What do I do *now?|O que faço agora?
I can see the bag in our system.|Consigo ver a mala no nosso sistema.|Where exactly is it *now?|Onde está exatamente neste momento?
It looks like your suitcase is in Dublin.|Parece que a sua mala está em Dublin.|Can you *check that again, please?|Pode confirmar, por favor?`,
`Assistente|Prever a entrega|Combinar uma chamada|Confirmar a recolha|Preparar a deslocação
Your bag will come on a later flight.|A mala virá num voo posterior.|Will it arrive *tomorrow?|Vai chegar amanhã?
We'll send your bag to Lisbon.|Vamos enviar a sua mala para Lisboa.|How long will that *take?|Quanto tempo vai demorar?
Your suitcase will be sent on from Dublin.|A sua mala será enviada de Dublin.|Will you *let me know when it arrives?|Vai avisar-me quando chegar?
We'll arrange delivery from Lisbon.|Vamos tratar do envio a partir de Lisboa.|Where will you *send it?|Para onde a vão enviar?
You'll need to go to the bus station.|Terá de ir à estação de autocarros.|I'll need to arrange *transport.|Vou precisar de arranjar transporte.
We'll use the nearest bus station.|Vamos usar a estação de autocarros mais próxima.|Will I need to go there *myself?|Vou precisar de lá ir pessoalmente?
The collection point will be the bus station.|O local de recolha será a estação de autocarros.|Will you send me the *address?|Vai enviar-me a morada?
You'll be able to collect it at the bus station.|Vai poder levantá-la na estação de autocarros.|When will it be *ready?|Quando estará pronta?
I'll call you with the details.|Vou ligar-lhe com os pormenores.|Thanks. I'll keep my *phone on.|Agradeço. Vou manter o telemóvel ligado.
I'll confirm everything before you leave.|Vou confirmar tudo antes de sair.|Great. I'll *wait for your call.|Ótimo. Vou esperar pela sua chamada.
I'll make a note of your request.|Vou tomar nota do seu pedido.|Thanks. I'll call *again later.|Agradeço. Volto a ligar mais tarde.
We'll be in touch.|Vamos entrar em contacto.|Thank you. I'll look out for your *message.|Agradeço. Vou estar à espera da sua mensagem.`,
`Amigo|Um encontro no café|Uma amizade inesperada|Infâncias parecidas|A primeira conversa
Did you meet Rachel in person?|Conheceste a Rachel pessoalmente?|Yes, we met for *coffee.|Sim, fomos tomar café.
How did you get to know Rachel?|Como conheceste a Rachel?|We *met at a café.|Conhecemo-nos num café.
What did you do with Rachel?|O que fizeste com a Rachel?|We had a *chat over coffee.|Conversámos enquanto tomávamos café.
Where did you first see Rachel?|Onde viste a Rachel pela primeira vez?|At a *café. We got talking right away.|Num café. Começámos logo a conversar.
What broke the ice?|O que quebrou o gelo?|We both loved *swimming as kids.|Ambas adorávamos nadar em pequenas.
Did you have much in common?|Tinham muito em comum?|We both *trained in the pool as kids.|Ambas treinávamos na piscina em pequenas.
What did you talk about first?|De que falaram primeiro?|We talked about our *childhood.|Falámos da nossa infância.
Did you share any hobbies?|Tinham algum passatempo em comum?|Yes, we both *swam when we were young.|Sim, ambas nadávamos em pequenas.
Did you see each other again?|Voltaram a encontrar-se?|Yes, we went for a *swim together.|Sim, fomos nadar juntas.
What happened after that?|O que aconteceu depois?|We *signed up for swimming events.|Inscrevemo-nos em provas de natação.
Did you stay in touch?|Mantiveram o contacto?|Yes, we even went out for a *meal.|Sim, até fomos comer fora.
Did you end up becoming friends?|Acabaram por ficar amigas?|Yes, we spent more *time together.|Sim, passámos mais tempo juntas.`,
`Rachel|Uma paixão em comum|Conversar sobre desporto|O gosto pela natação|No café com a Rachel
So, what do you enjoy doing?|Então, o que gostas de fazer?|I really enjoy *swimming.|Gosto muito de nadar.
Are you into sport at all?|Gostas de desporto?|Yes, I love the *pool.|Sim, adoro a piscina.
What do you do in your spare time?|O que fazes nos tempos livres?|I like to *swim.|Gosto de nadar.
Do you have a favourite sport?|Tens um desporto preferido?|Swimming is my *favourite.|A natação é o meu preferido.
Me too! Do you go often?|Eu também! Vais muitas vezes?|I go whenever I *can.|Vou sempre que posso.
I love swimming too. Do you train?|Também adoro nadar. Treinas?|I swim for *fun these days.|Hoje em dia nado por prazer.
We have that in common. Do you swim alone?|Temos isso em comum. Nadas sozinha?|Sometimes, but I like *company.|Às vezes, mas gosto de companhia.
I swim too! What do you like about it?|Também nado! Do que gostas na natação?|It helps me *relax.|Ajuda-me a relaxar.
How about football?|E futebol?|I don't really *follow it.|Não acompanho muito.
It's nice to meet another swimmer.|É bom conhecer outra nadadora.|I feel the *same way.|Sinto o mesmo.
Do you know many swimmers here?|Conheces muitos nadadores aqui?|I'm always happy to meet *more.|Tenho sempre gosto em conhecer mais.
Are you interested in swimming events?|Interessam-te as provas de natação?|Yes, that sounds *great.|Sim, parece-me ótimo.`,
`Rachel|Combinar uma ida à piscina|Trocar contactos|Um convite para nadar|Um plano a duas
Shall we go swimming together?|Vamos nadar juntas?|Yes, I'd *love to.|Sim, adorava.
Would you like to meet at the pool?|Gostavas de te encontrar comigo na piscina?|Sure, I'll bring my *goggles.|Claro, vou levar os óculos de natação.
How about a swim next week?|Que tal irmos nadar na próxima semana?|That sounds *perfect.|Parece-me perfeito.
Will you join me for a swim?|Vens nadar comigo?|Of *course! Let's do that.|Claro! Vamos a isso.
Will you send me your number?|Vais enviar-me o teu número?|Yes, I'll write it *down.|Sim, vou anotá-lo.
How will we pick a time?|Como vamos escolher uma hora?|I'll *text you later.|Mando-te uma mensagem mais logo.
Shall I send you the opening times?|Queres que te envie os horários?|Please do. I'll check my *calendar.|Sim, por favor. Vou ver a minha agenda.
When shall we sort out the details?|Quando tratamos dos pormenores?|I'll call you *tonight.|Ligo-te esta noite.
Shall we eat afterwards too?|Vamos também comer depois?|Sure. I'll find a place *nearby.|Claro. Vou procurar um sítio perto.
Great. I'd better go.|Ótimo. Tenho de ir.|See you *soon, Rachel!|Até breve, Rachel!
I'll see you at the pool, then.|Então, vemo-nos na piscina.|I'll be *there!|Lá estarei!
Let's keep in touch.|Vamos mantendo o contacto.|We will. Enjoy the rest of your *day!|Vamos, sim. Tem um bom resto de dia!`,
 `Amigo|A conta já paga|Uma surpresa em Dublin|A gorjeta do jantar|Um aniversário especial
How was dinner in Dublin?|Como correu o jantar em Dublin?|Someone *paid for our meal!|Alguém pagou a nossa refeição!
What happened at the pizza place?|O que aconteceu na pizzaria?|A stranger picked up the *bill.|Um desconhecido pagou a conta.
Why was that birthday so special?|Porque foi tão especial esse aniversário?|A *stranger paid for dinner.|Um desconhecido pagou o jantar.
How did the evening go?|Como correu a noite?|Someone paid for our *dinner in Dublin.|Alguém pagou o nosso jantar em Dublin.
When did you find out?|Quando soubeste?|When we *asked for the bill.|Quando pedimos a conta.
Did the waiter explain why?|O empregado explicou porquê?|He said it was a Christmas *tradition.|Disse que era uma tradição de Natal.
Did you know the person?|Conheciam a pessoa?|No, we'd *never met.|Não, nunca nos tínhamos conhecido.
How did that make you feel?|Como te sentiste?|I was really *surprised.|Fiquei mesmo surpreendido.
Did you still leave a tip?|Mesmo assim deixaram gorjeta?|Yes, we *left one for the waiter.|Sim, deixámos uma ao empregado.
What did you do with your cash?|O que fizeram com o dinheiro?|We tipped the waiter and *shared the rest.|Demos uma gorjeta ao empregado e partilhámos o resto.
Did you pass the kindness on?|Retribuíram a gentileza?|Yes, we helped pay for two other *tables.|Sim, ajudámos a pagar outras duas mesas.
Was it a good birthday in the end?|Afinal foi um bom aniversário?|It was a *night to remember.|Foi uma noite inesquecível.`,
`Empregado|Pedir para pagar|Perguntar pela conta|Esclarecer a oferta|Aceitar uma gentileza
Are you ready to pay?|Já querem pagar?|Yes, could we have the *bill?|Sim, pode trazer-nos a conta?
Is there anything else you need?|Precisam de mais alguma coisa?|Just the *bill, thanks.|Só a conta, por favor.
Are you finished here?|Já terminaram?|Yes, can we *pay now?|Sim, podemos pagar agora?
How is everything this evening?|Está tudo bem esta noite?|Lovely, thanks. Can we get the *bill?|Tudo ótimo, obrigado. Pode trazer-nos a conta?
Someone else is covering your meal.|Outra pessoa está a pagar a vossa refeição.|Do you mean the *whole meal?|Refere-se à refeição toda?
There's nothing to pay. It's a gift.|Não têm de pagar nada. É uma oferta.|Is that *right?|É mesmo assim?
Another customer is treating you tonight.|Esta noite é outro cliente que vos oferece o jantar.|Are you *sure?|Tem a certeza?
Your bill is already taken care of.|A vossa conta já está paga.|Is this a *surprise?|É uma surpresa?
Yes, it's a Christmas tradition of his.|Sim, é uma tradição de Natal dele.|That's a lovely *tradition.|É uma tradição muito bonita.
Yes, he picks a table every Christmas.|Sim, ele escolhe uma mesa todos os Natais.|That's very *kind of him.|É muito simpático da parte dele.
Yes. Are you happy with that?|Sim. Concordam?|Of course. What a *lovely gesture!|Claro. Que gesto tão bonito!
Yes, the meal is a gift from him.|Sim, a refeição é uma oferta dele.|That's so *generous. Thank you.|Que generosidade. Agradeço muito.`,
`Acompanhante|Retribuir a oferta|Decidir a gorjeta|Ajudar outras mesas|Despedir-se depois do jantar
Someone else has paid. What shall we do?|Outra pessoa pagou. O que vamos fazer?|Let's leave a *tip first.|Vamos primeiro deixar uma gorjeta.
Will we still tip the waiter?|Vamos dar gorjeta ao empregado na mesma?|Of course. I'll leave him some *cash.|Claro. Vou deixar-lhe algum dinheiro.
What about the waiter?|E o empregado?|We'll *give him a tip.|Vamos dar-lhe uma gorjeta.
How will we thank the waiter?|Como vamos agradecer ao empregado?|We'll leave a *nice tip.|Vamos deixar uma boa gorjeta.
What shall we do with the rest?|O que vamos fazer com o resto?|We'll *split it between the other tables.|Vamos dividi-lo pelas outras mesas.
Shall we help the other tables too?|Vamos ajudar as outras mesas também?|Yes, let's pay *part of their bills.|Sim, vamos pagar parte das contas.
What about the two tables over there?|E aquelas duas mesas ali?|We'll put the *rest towards their meals.|O resto fica para ajudar a pagar as refeições.
Can we pass the gift on?|Podemos retribuir o gesto?|Yes, let's *share what's left with both tables.|Sim, vamos dividir o que sobra pelas duas mesas.
Who will tell the waiter?|Quem vai dizer ao empregado?|I'll *explain it to him.|Eu explico-lhe.
Shall I speak to the waiter?|Queres que fale com o empregado?|Yes, I'll *wait here.|Sim, espero aqui.
Will you tell anyone about this?|Vais contar isto a alguém?|I'll tell my *friends tomorrow.|Amanhã conto aos meus amigos.
Ready to go?|Vamos embora?|I'll just thank the waiter *first.|Vou só agradecer primeiro ao empregado.`,
`Colega|Rever o pedido|Reconstituir o abastecimento|Comparar as quantidades|Descobrir a discrepância
What did you order in Mount Isa?|O que pediu em Mount Isa?|I asked for four hundred *litres.|Pedi quatrocentos litros.
What happened before the flight?|O que aconteceu antes do voo?|I *ordered four hundred litres of fuel.|Pedi quatrocentos litros de combustível.
How much fuel did you request?|Quanto combustível pediu?|I requested four *hundred litres.|Pedi quatrocentos litros.
What did you ask the refueller to do?|O que pediu ao abastecedor?|I asked him to *add four hundred litres.|Pedi-lhe que acrescentasse quatrocentos litros.
What was on the receipt?|O que constava do comprovativo?|It *said four hundred litres.|Indicava quatrocentos litros.
Did the paperwork match the order?|A documentação correspondia ao pedido?|Yes, the *figures matched.|Sim, os valores coincidiam.
Did you see the receipt?|Viu o comprovativo?|Yes, it showed the *amount I requested.|Sim, indicava a quantidade que pedi.
Was the full amount recorded?|A quantidade total ficou registada?|Yes, four hundred litres were *recorded.|Sim, ficaram registados quatrocentos litros.
How much was actually delivered?|Quanto foi de facto fornecido?|Only *two hundred litres.|Apenas duzentos litros.
Did you know about the error then?|Na altura sabia do erro?|No, nobody *told me.|Não, ninguém me informou.
And what did you learn later?|E o que soube mais tarde?|They only *added half the amount.|Só acrescentaram metade da quantidade.
How big was the discrepancy?|Qual foi a diferença?|There was a *difference of two hundred litres.|Houve uma diferença de duzentos litros.`,
`Abastecedor|Rever a quantidade|Conferir o comprovativo|Comparar os valores|Esclarecer o pedido
What do you need to check?|O que precisa de verificar?|The fuel *receipt, please.|O comprovativo do abastecimento, por favor.
Can I help with the paperwork?|Posso ajudar com a documentação?|Yes, I have a *question about this receipt.|Sim, tenho uma dúvida sobre este comprovativo.
What are you looking at?|O que está a verificar?|I'm checking the *amount of fuel added.|Estou a verificar a quantidade de combustível acrescentada.
Do you have your copy handy?|Tem a sua cópia à mão?|Yes, I have it *here.|Sim, tenho-a aqui.
Which quantity is on your copy?|Que quantidade aparece na sua cópia?|It shows four hundred *litres.|Indica quatrocentos litros.
What does your receipt show?|O que indica o seu comprovativo?|The *figure here is four hundred litres.|O valor aqui é quatrocentos litros.
Can you read the amount to me?|Pode ler-me a quantidade?|It says four *hundred litres.|Diz quatrocentos litros.
Does it show the amount you requested?|Mostra a quantidade que pediu?|Yes, it shows the *full four hundred litres.|Sim, mostra os quatrocentos litros na totalidade.
My record shows two hundred litres.|O meu registo indica duzentos litros.|Can we check the *difference together?|Podemos verificar a diferença em conjunto?
I'm seeing a different figure here.|Vejo aqui um valor diferente.|What *amount do you see?|Que quantidade vê?
I have two hundred litres here.|Tenho aqui duzentos litros.|That's *half the amount on my copy.|É metade da quantidade que consta da minha cópia.
Those figures don't match my records.|Esses valores não coincidem com os meus registos.|Can you show me your *records?|Pode mostrar-me os seus registos?`,
`Abastecedor|Confirmar os registos|Aguardar uma resposta|Combinar a verificação|Pedir uma nova cópia
I'll check the fuel records.|Vou consultar os registos de combustível.|Will you *confirm how much was added?|Pode confirmar quanto foi acrescentado?
We'll look into the discrepancy.|Vamos analisar a discrepância.|When will you have an *answer?|Quando terá uma resposta?
I'll compare the two amounts.|Vou comparar as duas quantidades.|Will you check the *receipt too?|Vai verificar também o comprovativo?
We'll review the paperwork.|Vamos rever a documentação.|Can you let me know what you *find?|Pode avisar-me do que encontrar?
I'll check with the office first.|Vou confirmar primeiro com o escritório.|I'll wait for your *update.|Fico a aguardar notícias suas.
I'll need to speak to my colleague.|Vou precisar de falar com o meu colega.|I'll *wait while you do that.|Vou aguardar enquanto fala com ele.
We'll check both copies now.|Vamos verificar já as duas cópias.|I'll have my copy *ready.|Vou ter a minha cópia à mão.
I'll contact you after the review.|Vou contactá-lo depois da análise.|I'll keep my phone *on.|Vou manter o telemóvel ligado.
Will you need a written confirmation?|Vai precisar de uma confirmação por escrito?|Yes, please *send it to me.|Sim, envie-ma, por favor.
Who will update operations?|Quem vai informar as operações?|I'll *contact them myself.|Vou contactá-las pessoalmente.
Shall I call you as soon as I know?|Ligo-lhe assim que souber?|Yes, I'll be *available.|Sim, estarei disponível.
I'll make sure you get a copy.|Vou garantir que recebe uma cópia.|Thanks. I'll check it when it *arrives.|Agradeço. Vou verificá-la quando chegar.`
]

// Um pormenor opcional alarga o diálogo e dá contexto à mesma ocorrência.
const followUps=[
 'Was it a long holiday?|As férias foram longas?|No, just four days.|Não, só quatro dias.',
 'Are you staying long?|Vai ficar muito tempo?|Only four days, so I really need my bag.|Só quatro dias, por isso preciso mesmo da mala.',
 'How long will you be in Portugal?|Quanto tempo vai estar em Portugal?|Just four days in all.|Apenas quatro dias no total.',
 'What does Rachel do?|O que faz a Rachel?|She works as a scientist.|É cientista.',
 'What do you do for work?|O que fazes profissionalmente?|I work in a creative field.|Trabalho numa área criativa.',
 'Would you like to try a swimming event sometime?|Gostavas de participar numa prova de natação um dia?|Yes, we could sign up together.|Sim, podíamos inscrever-nos juntas.',
 'What were you celebrating?|O que estavam a festejar?|It was a birthday dinner.|Era um jantar de aniversário.',
 'Is it a special occasion?|É uma ocasião especial?|Yes, we’re celebrating a birthday.|Sim, estamos a festejar um aniversário.',
 'Shall we come back here sometime?|Voltamos cá um dia destes?|I’d like that very much.|Gostava muito.',
 'Did you collect the paperwork yourself?|Foi buscar a documentação pessoalmente?|Yes, when I returned to the airport.|Sim, quando voltei ao aeroporto.',
 'Are you referring to the amount added?|Refere-se à quantidade acrescentada?|Yes, not the total on board.|Sim, não ao total a bordo.',
 'Will you need the exact figures?|Vai precisar dos valores exatos?|Yes, both the requested and the actual amount.|Sim, a quantidade pedida e a real.'
]
// A ordem alterna em cada ronda. Cada receita tem um identificador estável no caderno.
const blocks=scripts.map((s,i)=>{
 const [head,...rows]=s.trim().split('\n')
 const [role,...names]=head.split('|')
 const exchanges=rows.concat(followUps[i]).map(row=>{
 const [en,pt,reply,tr]=row.split('|')
 return [{en,pt},{en:reply.replace('*',''),pt:tr,target:reply.match(/\*([a-zé]+)/i)?.[1]}]
 })
 return {role,names,exchanges}
})
// Gera percursos sem repetir a mesma combinação de falas dentro da ronda.
function variant(s,t,n){
 if(s>=4)return expandLesson(s,t,n)
 const {role,names,exchanges}=blocks[3*s+t]
 const a=n%4,b=(a+Math.floor(n/4))%4,c=(a+Math.floor(n/16))%4
 const order=[a,4+b,8+c]
 if((a+Math.floor(n/64))%2===1)order.splice(2,0,12)
 const lines=order.flatMap(x=>exchanges[x])
 const targetLine=lines.map((l,i)=>l.target?i:-1).filter(k=>k!==-1)[(n+Math.floor(n/128))%3]
 return {id:`${s}-v${t}-${n}`,scene:s,idx:12+n,time:t,role,name:names[a]+' · '+(n+5),lines,targetLine,target:lines[targetLine].target,generated:true}
}

