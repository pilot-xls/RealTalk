// Cada cenário aponta para o relato da ocorrência. Os diálogos são adaptações para estudo.
// Cada grupo de quatro cenas corresponde ao passado, ao presente ou ao futuro.
// O asterisco marca a palavra que falta no exercício. As barras separam as falas e as traduções.
const expansion=[
{
name:'De táxi',category:'Transportes',icon:'taxi',
heading:'Apanha um táxi em Heathrow, indica o destino e recupera uma mala esquecida.',
source:'Evening Standard · 2012',url:'https://www.standard.co.uk/news/london/london-taxi-driver-found-17-000-on-his-back-seat-then-traced-the-owner-7681292.html',
fact:'Em Londres, um passageiro apanhou um táxi no terminal 5 de Heathrow até um hotel em Chelsea Harbour. O motorista encontrou uma mala com dinheiro no banco de trás e procurou o passageiro para a devolver.',
script:`À saída do terminal|Amigo|Where did you get a taxi?|Onde apanhaste um táxi?|Outside *Terminal Five at Heathrow.|À saída do terminal cinco de Heathrow.|Was the hotel far away?|O hotel ficava longe?|It was in Chelsea Harbour.|Ficava em Chelsea Harbour.
A gorjeta do motorista|Amigo|How much did you pay the driver?|Quanto pagaste ao motorista?|I paid *eighty pounds in all.|Paguei oitenta libras ao todo.|Did that include a tip?|Isso incluía gorjeta?|Yes, thirteen pounds.|Sim, treze libras.
Uma mala esquecida|Rececionista|When did you last see your bag?|Quando viu a sua mala pela última vez?|I left it on the back *seat.|Deixei-a no banco de trás.|Was it a taxi from Heathrow?|Era um táxi de Heathrow?|Yes, the driver dropped me off here.|Sim, o motorista deixou-me aqui.
O regresso do motorista|Amigo|Did you get your money back?|Recuperaste o dinheiro?|Yes, the *driver came back with my bag.|Sim, o motorista voltou com a minha mala.|Was everything there?|Estava lá tudo?|Yes, even the cash.|Sim, até o dinheiro.
Indicar o destino|Motorista|Where to?|Para onde vamos?|The *hotel in Chelsea Harbour, please.|Para o hotel em Chelsea Harbour, por favor.|Do you have the address?|Tem a morada?|Yes, here it is on my phone.|Sim, tenho-a aqui no telemóvel.
Acertar a tarifa|Motorista|Here we are. That's sixty-seven pounds.|Chegámos. São sessenta e sete libras.|Does the *fare include a tip?|A tarifa inclui gorjeta?|No, that's up to you.|Não, fica ao seu critério.|Here's eighty. Keep the change.|Aqui tem oitenta. Fique com o troco.
Confirmar a mala|Motorista|Is this your bag?|Esta mala é sua?|Yes, that's *mine! Where was it?|Sim, é minha! Onde estava?|On the back seat of my cab.|No banco de trás do meu táxi.|I can't thank you enough.|Nem sei como lhe agradecer.
Pagar a viagem|Motorista|How would you like to pay?|Como deseja pagar?|Can I pay in *cash?|Posso pagar em dinheiro?|Of course. Do you need a receipt?|Claro. Precisa de recibo?|Yes, please. It's for work.|Sim, por favor. É para o trabalho.
Pedir um táxi|Assistente|Will you need a taxi when you arrive?|Vai precisar de táxi quando chegar?|Yes, I'll need one from *Heathrow.|Sim, vou precisar de um à saída de Heathrow.|Which terminal will you arrive at?|A que terminal vai chegar?|I'll be at Terminal Five.|Estarei no terminal cinco.
Combinar a paragem|Motorista|Where shall I drop you off?|Onde quer que o deixe?|I'll get out by the hotel *entrance.|Vou sair junto à entrada do hotel.|Will you need a hand with your bag?|Vai precisar de ajuda com a mala?|Thanks, I'll take it myself.|Agradeço, mas eu levo-a.
Voltar ao hotel|Motorista|I've found a bag. Will you be at the hotel?|Encontrei uma mala. Vai estar no hotel?|Yes, I'll *wait at reception.|Sim, vou esperar na receção.|I'll bring it back to you.|Vou levar-lha de volta.|Thanks. I'll meet you outside.|Agradeço. Vou ter consigo lá fora.
Telefonar para o táxi|Rececionista|What will you do about your bag?|O que vai fazer em relação à mala?|I'll *call the taxi driver.|Vou ligar ao motorista do táxi.|Shall I stay here in case he comes back?|Quer que fique aqui caso ele volte?|Yes, I'll be right back.|Sim, volto já.`
},
{
name:'No hotel',category:'Viagens',icon:'hotel',
heading:'Confirma a reserva na receção e explica por que motivo as instalações não correspondem às fotografias.',
source:'Italian Insider · 2022',url:'https://www.italianinsider.it/?q=node/11245',
fact:'Uma hóspede de um hotel em Vieste, Itália, contestou as diferenças entre as fotografias publicadas e as instalações. A piscina era mais pequena do que parecia e o ginásio só tinha um aparelho. Acabou por obter um reembolso por decisão judicial.',
script:`A reserva pela Internet|Rececionista|How did you book your stay?|Como fez a reserva?|I *booked online after seeing the photos.|Reservei pela Internet depois de ver as fotografias.|Have you got the confirmation?|Tem a confirmação?|Yes, I printed a copy.|Sim, imprimi uma cópia.
Pagamento antecipado|Rececionista|Did you pay on arrival?|Pagou à chegada?|No, I paid in *advance.|Não, paguei antecipadamente.|Did you pay for the whole stay?|Pagou a estadia toda?|Yes, here's my receipt.|Sim, aqui está o recibo.
Comparar as fotografias|Amigo|What was wrong with the hotel?|O que se passava com o hotel?|The pool was much *smaller than it looked.|A piscina era muito mais pequena do que parecia.|What about the gym?|E o ginásio?|It only had one machine.|Só tinha um aparelho.
A reclamação|Amigo|Did you speak to the owner?|Falaste com o proprietário?|Yes, I asked for a *refund.|Sim, pedi um reembolso.|Did he agree?|Ele concordou?|No, we couldn't agree on a solution.|Não, não chegámos a acordo.
Chegada à receção|Rececionista|Good afternoon. Do you have a reservation?|Boa tarde. Tem reserva?|Yes, I'd like to *check in.|Sim, gostaria de fazer o check-in.|May I see your booking confirmation?|Pode mostrar-me a confirmação da reserva?|Of course. Here it is.|Claro. Aqui está.
O tamanho da piscina|Rececionista|Is there a problem with the pool?|Há algum problema com a piscina?|It looks much bigger in the *photos.|Parece muito maior nas fotografias.|Can you show me which ones?|Pode mostrar-me quais?|Yes, these are on your website.|Sim, estão no vosso site.
Falar com o responsável|Rececionista|What seems to be the problem?|Qual é o problema?|The *gym only has one machine.|O ginásio só tem um aparelho.|Would you like to speak to the owner?|Quer falar com o proprietário?|Yes, please. Is he here now?|Sim, por favor. Está cá agora?
Pedir esclarecimentos|Responsável|What can I do for you?|Em que posso ajudar?|I'd like to discuss my *booking.|Gostaria de falar sobre a minha reserva.|Is it about the facilities?|É por causa das instalações?|Yes, they don't match the photos.|Sim, não correspondem às fotografias.
Planear a estadia|Rececionista|Will you be using the gym?|Vai utilizar o ginásio?|Yes, and I'll use the *pool too.|Sim, e também vou usar a piscina.|Shall I send you the opening times?|Quer que lhe envie os horários?|Yes, I'll check them before I book.|Sim, vou consultá-los antes de reservar.
Pedir uma resposta|Rececionista|The owner will be back later.|O proprietário volta mais tarde.|Will you ask him to *contact me?|Pode pedir-lhe que me contacte?|Shall I give him your number?|Quer que lhe dê o seu número?|Yes, I'll keep my phone on.|Sim, vou manter o telemóvel ligado.
Antecipar a saída|Rececionista|Will you be staying tonight?|Vai ficar esta noite?|No, I'll be *leaving today.|Não, vou sair hoje.|Would you like a copy of the bill?|Quer uma cópia da conta?|Yes, please. I'll need it for my complaint.|Sim, por favor. Vou precisar dela para a reclamação.
Despedida na receção|Rececionista|How will you get in touch with us?|Como nos vai contactar?|I'll send the photos by *email.|Vou enviar as fotografias por correio eletrónico.|We'll review your request.|Vamos analisar o seu pedido.|Thank you. I'll wait for your reply. Goodbye.|Agradeço. Fico a aguardar a vossa resposta. Até à próxima.`
},
{
name:'Na loja de roupa',category:'Compras',icon:'shirt',
heading:'Compraste um casaco pela Internet. Pede outro tamanho e acompanha a troca.',
source:'Rede de Centros Europeus do Consumidor · Croácia',url:'https://www.eccnet.eu/fr/media/358/download#page=40',
fact:'Um consumidor de Zagreb recebeu um casaco de tamanho errado e devolveu-o. O artigo de substituição demorou meses a chegar. Após a intervenção da rede europeia de apoio ao consumidor, o casaco foi entregue.',
script:`A encomenda|Assistente|What did you order from us?|O que nos encomendou?|I ordered a *jacket online.|Encomendei um casaco pela Internet.|When did you notice the problem?|Quando reparou no problema?|When I tried it on.|Quando o experimentei.
Um tamanho errado|Amigo|How did the jacket fit?|Como te assentou o casaco?|It was the wrong *size.|Era o tamanho errado.|Did you keep it?|Ficaste com ele?|No, I sent it back.|Não, devolvi-o.
A devolução|Assistente|Did you return the jacket?|Devolveu o casaco?|Yes, I *sent it back months ago.|Sim, enviei-o de volta há meses.|Did you ask for a refund?|Pediu um reembolso?|No, I asked for the right size.|Não, pedi o tamanho certo.
Uma longa espera|Amigo|Did the new jacket ever arrive?|O casaco novo chegou a aparecer?|Yes, but it took *months.|Sim, mas demorou meses.|Who helped you?|Quem te ajudou?|The consumer centre helped me.|O centro de apoio ao consumidor ajudou-me.
Experimentar outro tamanho|Assistente|Does the jacket fit you?|O casaco serve-lhe?|No. Can I *try a different size?|Não. Posso experimentar outro tamanho?|Which size do you need?|De que tamanho precisa?|The one on my order, please.|O da minha encomenda, por favor.
Pedir uma troca|Assistente|Would you like your money back?|Quer o dinheiro de volta?|I'd prefer an *exchange.|Preferia uma troca.|Do you want the same jacket?|Quer o mesmo casaco?|Yes, just in the right size.|Sim, só quero o tamanho certo.
Localizar o envio|Assistente|Do you have your order number?|Tem o número da encomenda?|Yes, I'm waiting for a *replacement.|Sim, estou à espera de um artigo de substituição.|Does your account show a delivery date?|A sua conta indica uma data de entrega?|No, that's why I'm calling.|Não, é por isso que estou a ligar.
Confirmar a etiqueta|Assistente|What does the label say?|O que diz a etiqueta?|The *label shows a different size.|A etiqueta indica um tamanho diferente.|Different from your order?|Diferente do que encomendou?|Exactly. Can you check it for me?|Exatamente. Pode verificar, por favor?
Enviar o casaco|Assistente|Will you be returning the jacket?|Vai devolver o casaco?|Yes, I'll send it back by *post.|Sim, vou enviá-lo pelo correio.|Will you include the order number?|Vai incluir o número da encomenda?|Yes, I'll put it in the package.|Sim, vou pô-lo na embalagem.
Confirmar a substituição|Assistente|We'll arrange an exchange.|Vamos tratar da troca.|When will you *send the new jacket?|Quando vão enviar o casaco novo?|I'll check with my colleague.|Vou confirmar com o meu colega.|Will you email me when you know?|Envia-me um email quando souber?
Pedir apoio|Amigo|What will you do if it doesn't arrive?|O que vais fazer se não chegar?|I'll contact the consumer *centre.|Vou contactar o centro de apoio ao consumidor.|Will you send them the emails?|Vais enviar-lhes os emails?|Yes, I'll send them everything.|Sim, vou enviar-lhes tudo.
Acompanhar a entrega|Assistente|We'll send you a link.|Vamos enviar-lhe uma ligação.|Will I be able to *track the package?|Vou poder acompanhar o envio?|Yes, once it leaves the shop.|Sim, assim que sair da loja.|Thanks. I'll check again tomorrow.|Agradeço. Volto a verificar amanhã.`
},
{
name:'No supermercado',category:'Compras',icon:'cart',
heading:'Chegaste à caixa e percebeste que te esqueceste da carteira. Explica a situação e combina como pagar.',
source:'Asda · Omagh, 2022',url:'https://corporate.asda.com/20221118/omagh-colleague-pamela-pays-for-customers-shopping-after-forgetting-purse',
fact:'Numa loja em Omagh, na Irlanda do Norte, uma cliente começou a repor os artigos nas prateleiras porque se esquecera da carteira. Uma funcionária pagou as compras. A cliente voltou para lhe devolver o dinheiro e entregar um cartão de agradecimento.',
script:`À procura da carteira|Amigo|What happened at the supermarket?|O que aconteceu no supermercado?|I forgot my *purse.|Esqueci-me da carteira.|When did you notice?|Quando é que reparaste?|At the till, when I went to pay.|Na caixa, quando ia pagar.
De volta às prateleiras|Amigo|What did you do about the shopping?|O que fizeste às compras?|I started putting the *groceries back.|Comecei a voltar a pôr as compras no lugar.|Did anyone see you?|Alguém te viu?|Yes, a member of staff came over.|Sim, uma funcionária veio ter comigo.
A ajuda da funcionária|Amigo|How did you pay in the end?|Como pagaste afinal?|A member of *staff paid for me.|Uma funcionária pagou por mim.|Did you know her?|Conhecia-la?|No, we'd never met before.|Não, nunca nos tínhamos visto.
Um cartão de agradecimento|Amigo|Did you go back to the shop?|Voltaste à loja?|Yes, I took her a *card.|Sim, levei-lhe um cartão.|Did you pay her back too?|Também lhe devolveste o dinheiro?|Of course. I thanked her in person.|Claro. Agradeci-lhe pessoalmente.
Na caixa|Funcionária|Cash or card?|Dinheiro ou cartão?|Sorry, I can't find my *purse.|Desculpe, não encontro a carteira.|Would you like a minute to look?|Quer um minuto para procurar?|Yes, please. It might be in my bag.|Sim, por favor. Pode estar na mala.
Devolver os artigos|Funcionária|Do you need a hand?|Precisa de ajuda?|Where do I put these *items back?|Onde volto a pôr estes artigos?|Is there a problem with them?|Há algum problema com eles?|No, I don't have any money with me.|Não, não tenho dinheiro comigo.
Aceitar ajuda|Funcionária|Can I pay for your shopping?|Posso pagar as suas compras?|Are you *sure? That's very kind.|Tem a certeza? É muito simpático da sua parte.|Of course. It's no trouble.|Claro. Não custa nada.|Thank you. How much do I owe you?|Muito obrigada. Quanto lhe devo?
Procurar a funcionária|Colega|Are you looking for someone?|Está à procura de alguém?|Yes, is *Pamela here today?|Sim, a Pamela está cá hoje?|Is it about your shopping?|É por causa das suas compras?|Yes, I have something for her.|Sim, tenho uma coisa para ela.
Guardar as compras|Funcionária|Shall I keep these here for you?|Quer que guarde isto aqui?|Yes, I'll come *back with my purse.|Sim, vou voltar com a carteira.|Will you be long?|Vai demorar?|No, I'll be as quick as I can.|Não, vou tentar ser rápida.
Combinar o pagamento|Funcionária|I'll cover the shopping for you.|Vou pagar-lhe as compras.|I'll pay you back *tomorrow.|Amanhã devolvo-lhe o dinheiro.|There's no rush.|Não tem pressa.|Thank you. I'll come straight here.|Muito obrigada. Venho logo cá.
Preparar um agradecimento|Amigo|How will you thank her?|Como lhe vais agradecer?|I'll write her a *thank-you card.|Vou escrever-lhe um cartão de agradecimento.|Will you take it to the shop?|Vais levá-lo à loja?|Yes, I'll give it to her myself.|Sim, vou entregar-lho pessoalmente.
Voltar à loja|Colega|Will you come back another day?|Vai voltar noutro dia?|Yes, when will she be *working?|Sim, quando é que ela vai trabalhar?|I'll check for you.|Vou verificar.|Thanks, I'll wait by the till.|Agradeço, espero junto à caixa.`
},
{
name:'No metro',category:'Transportes',icon:'train',
heading:'Em Londres, parte da Northern line está fechada para obras. Procura uma alternativa e combina onde sair.',
source:'Transport for London · Bank, 2022',url:'https://content.tfl.gov.uk/eqia-bank-blockade-2022.pdf',
fact:'Em 2022, as obras de modernização da estação de Bank implicaram o encerramento temporário do troço da Northern line entre Kennington e Moorgate, via Bank. A rede preparou alternativas de transporte. O diálogo recria esse período e não representa o serviço atual.',
script:`Uma viagem interrompida|Amigo|Why did you change trains?|Porque mudaste de comboio?|Part of the line was *closed.|Parte da linha estava fechada.|Was it near Bank?|Foi perto de Bank?|Yes, there was work at the station.|Sim, havia obras na estação.
O desvio|Amigo|How did you get there in the end?|Como chegaste lá afinal?|I took a *bus instead.|Fui de autocarro em vez disso.|Did you find the stop easily?|Encontraste a paragem facilmente?|Yes, I asked a member of staff.|Sim, perguntei a um funcionário.
Pedir indicações|Amigo|Who helped you at the station?|Quem te ajudou na estação?|A member of staff showed me the *map.|Um funcionário mostrou-me o mapa.|Did you take a different route?|Foste por outro caminho?|Yes, I had to change trains.|Sim, tive de mudar de comboio.
O atraso|Colega|What took you so long?|Porque demoraste tanto?|I missed my *train.|Perdi o comboio.|Was it because of the closure?|Foi por causa do encerramento?|Yes, I had to find another route.|Sim, tive de procurar outro percurso.
Confirmar a linha|Funcionário|Where are you trying to get to?|Aonde quer chegar?|Does this *train go to Bank?|Este comboio vai para Bank?|Not today. That part of the line is closed.|Hoje não. Esse troço da linha está fechado.|Is there another way to get there?|Há outra maneira de lá chegar?
Encontrar a paragem|Funcionário|Are you looking for the bus?|Está à procura do autocarro?|Yes, where's the nearest *stop?|Sim, onde fica a paragem mais próxima?|Do you have the map?|Tem o mapa?|Yes. Can you show me on here?|Sim. Pode mostrar-me aqui?
Fazer transbordo|Funcionário|Do you need help with the map?|Precisa de ajuda com o mapa?|Where do I *change trains?|Onde mudo de comboio?|Which station are you heading for?|Para que estação vai?|I'm trying to get to Moorgate.|Estou a tentar chegar a Moorgate.
Saber o que está fechado|Funcionário|Which line do you need?|De que linha precisa?|The *Northern line. Is all of it closed?|Da Northern line. Está toda fechada?|No, just the section through Bank.|Não, só o troço que passa por Bank.|Where does that section start and end?|Onde começa e acaba esse troço?
Calcular a duração|Funcionário|When do you need to be there?|A que horas precisa de lá estar?|How long will the bus *take?|Quanto tempo vai demorar o autocarro?|It depends on the traffic.|Depende do trânsito.|I'll leave a little earlier, then.|Então vou sair um pouco mais cedo.
Combinar a saída|Amigo|Where will you get off?|Onde vais sair?|I'll get off at *Moorgate.|Vou sair em Moorgate.|Shall I meet you at the station?|Queres que vá ter contigo à estação?|Yes, I'll call when I get there.|Sim, ligo quando chegar.
Escolher uma alternativa|Amigo|Will you take the same route tomorrow?|Amanhã vais pelo mesmo caminho?|No, I'll try a *different line.|Não, vou experimentar outra linha.|Will you need to change trains?|Vais precisar de mudar de comboio?|I'll check the map tonight.|Vou ver o mapa logo à noite.
A reabertura|Funcionário|Can I help with your journey?|Posso ajudar com a sua viagem?|When will this section *open again?|Quando volta este troço a abrir?|I'll look up the date for you.|Vou consultar a data.|Thanks. I'll take the bus for now.|Agradeço. Por agora vou de autocarro.`
},
{
name:'Anúncios a bordo',category:'Aviação',icon:'plane',
heading:'És o piloto num voo entre a Islândia e Manchester. Informa os passageiros de que podem ver a aurora boreal.',
source:'ITV News · 2023',url:'https://www.itv.com/news/granada/2023-02-28/pilot-circles-plane-to-give-passengers-glimpse-of-northern-lights',
fact:'Em fevereiro de 2023, num voo da Islândia para Manchester, o piloto fez uma volta para que os passageiros dos dois lados pudessem ver a aurora boreal. As falas são uma recriação linguística, sem instruções operacionais. Nas conversas de anúncio, respondes como comandante ao pedido da tripulação.',
script:`Um voo especial|Passageiro|Where did you first see the lights?|Onde viu as luzes pela primeira vez?|We saw them over the *ocean.|Vimo-las sobre o oceano.|Was it on the way to Manchester?|Foi a caminho de Manchester?|Yes, about halfway through the flight.|Sim, a meio do voo, aproximadamente.
Explicar a volta|Passageiro|Why did we turn around?|Porque demos a volta?|We wanted both *sides to see the lights.|Queríamos que os dois lados vissem as luzes.|Did everyone get a chance?|Todos tiveram oportunidade?|Yes, we made a full circle.|Sim, demos uma volta completa.
As luzes da cabine|Passageiro|Why did the cabin go dark?|Porque ficou a cabine às escuras?|We turned the lights *off for a better view.|Apagámos as luzes para se ver melhor.|What was that light outside?|Que luz era aquela lá fora?|That was the northern lights.|Era a aurora boreal.
A primeira vista|Tripulante|Which side saw the lights first?|De que lado viram primeiro as luzes?|The passengers on the *left saw them first.|Os passageiros do lado esquerdo viram-nas primeiro.|What about the other side?|E os do outro lado?|They saw them after the turn.|Viram-nas depois da volta.
Saudação do comandante|Tripulante|Captain, would you like to welcome everyone?|Comandante, quer dar as boas-vindas a todos?|Good evening, everyone. This is your *captain speaking.|Boa noite a todos. Fala o vosso comandante.|Can you mention our destination?|Pode mencionar o nosso destino?|Welcome aboard our flight to Manchester.|Bem-vindos a bordo do nosso voo para Manchester.
Anunciar a aurora|Tripulante|Captain, can you tell everyone what we can see?|Comandante, pode dizer a todos o que estamos a ver?|Ladies and gentlemen, the northern *lights are visible now.|Senhoras e senhores, já é possível ver a aurora boreal.|Which side should they look out of?|Para que lado devem olhar?|You can see them on the left at the moment.|Neste momento podem vê-la do lado esquerdo.
Descrever a vista|Passageiro|What can you see from the front?|O que consegue ver lá da frente?|There's a beautiful *view of the northern lights.|Temos uma vista lindíssima da aurora boreal.|Can we see them from here?|Conseguimos vê-la daqui?|Yes, look out of the window on your left.|Sim, olhe pela janela do seu lado esquerdo.
Situar o voo|Tripulante|Could you give the passengers an update?|Pode dar informações aos passageiros?|We're about *halfway to Manchester.|Estamos sensivelmente a meio caminho de Manchester.|Can you mention the lights too?|Pode falar também das luzes?|We have a wonderful view of the northern lights tonight.|Esta noite temos uma vista maravilhosa da aurora boreal.
Uma oportunidade para todos|Tripulante|What shall we tell the people on the right?|O que dizemos às pessoas do lado direito?|You'll have a *chance to see the lights shortly.|Dentro de pouco tempo terão oportunidade de ver a aurora.|Will you let them know when?|Vai avisá-los quando for possível?|I'll make another announcement.|Farei outro anúncio.
Preparar novo anúncio|Tripulante|Will you speak to the passengers again?|Vai voltar a falar com os passageiros?|Yes, I'll make a short *announcement.|Sim, vou fazer um breve anúncio.|What will you say?|O que vai dizer?|We'll soon have a view from the right as well.|Em breve também teremos vista do lado direito.
Agradecer antes da chegada|Tripulante|Would you like to say a few words before we arrive?|Gostaria de dizer algumas palavras antes de chegarmos?|We'll be in *Manchester soon. Thank you for flying with us.|Em breve estaremos em Manchester. Agradecemos que tenham voado connosco.|Any last words about the view?|Alguma última palavra sobre a vista?|I hope you'll remember the northern lights as fondly as we will.|Espero que guardem uma recordação tão boa da aurora como nós.
A próxima mensagem|Passageiro|Will there be another update?|Vai haver mais informações?|Yes, I'll speak to everyone before we *land.|Sim, vou falar com todos antes de aterrarmos.|Will you mention the time of arrival?|Vai mencionar a hora de chegada?|Yes, I'll include that too.|Sim, também vou incluir essa informação.`
}
]

// Mais perguntas por tema, compatíveis com o relato de origem.
// O primeiro interlocutor pode pedir um pormenor ou verificar se percebeu bem.
const extensionPrompts=`How did you get from Heathrow to the hotel?|Como foste de Heathrow para o hotel?|I took a taxi from Terminal Five.|Apanhei um táxi no terminal cinco.
Was your bag in the front or the back?|A tua mala estava à frente ou atrás?|It was in the back of the taxi.|Estava na parte de trás do táxi.
What's the name of the area again?|Como se chama a zona, mesmo?|Chelsea Harbour, in London.|Chelsea Harbour, em Londres.
Is that the hotel by the harbour?|É o hotel junto ao porto?|Yes, that's the one.|Sim, é esse.
Where will you be staying in London?|Onde vai ficar em Londres?|I'll be at a hotel in Chelsea Harbour.|Vou ficar num hotel em Chelsea Harbour.
Will you have your phone with you?|Vai ter o telemóvel consigo?|Yes, you can call me on this number.|Sim, pode ligar-me para este número.
Where did you see the hotel photos?|Onde viu as fotografias do hotel?|I saw them online.|Vi-as na Internet.
Did you pay before you got there?|Pagou antes de lá chegar?|Yes, I paid for everything in advance.|Sim, paguei tudo antecipadamente.
Can I have your booking number?|Pode dar-me o número da reserva?|Yes, here it is.|Sim, aqui está.
Is this the right booking?|É esta a reserva certa?|Yes, that's my name on the confirmation.|Sim, é o meu nome na confirmação.
How shall we contact you?|Como devemos contactá-lo?|You can email me.|Podem enviar-me um email.
Will you need a written reply?|Vai precisar de uma resposta por escrito?|Yes, that would be very helpful.|Sim, seria muito útil.
Did you order the jacket in a shop?|Compraste o casaco numa loja?|No, I bought it online.|Não, comprei pela Internet.
What was wrong with the jacket?|Qual era o problema com o casaco?|It didn't fit me.|Não me servia.
Is it the jacket in this photo?|É o casaco desta fotografia?|Yes, that's the one I ordered.|Sim, foi esse que encomendei.
Is it just the size that's wrong?|É só o tamanho que está errado?|Yes, I'm happy with the jacket itself.|Sim, gosto do casaco em si.
Will you keep a copy of the order?|Vai guardar uma cópia da encomenda?|Yes, I'll keep it with my emails.|Sim, vou guardá-la com os emails.
Will the shop have your address?|A loja terá a sua morada?|Yes, it's on the order.|Sim, consta da encomenda.
Which shop was it?|Que loja era?|It was the supermarket in Omagh.|Era o supermercado de Omagh.
Did you have any cash on you?|Tinhas dinheiro contigo?|No, it was all in my purse.|Não, estava todo na carteira.
Is this your shopping?|São estas as suas compras?|Yes, those are my groceries.|Sim, são as minhas compras.
Do you need a minute?|Precisa de um minuto?|Yes, please. Thank you for your help.|Sim, por favor. Agradeço a ajuda.
Will you be back in Omagh soon?|Vai voltar a Omagh em breve?|Yes, I'll be here again soon.|Sim, volto cá em breve.
Will you come to the same store?|Vai voltar à mesma loja?|Yes, I'll come to this one.|Sim, volto a esta.
Which station was closed for work on the line?|Que estação estava afetada pelas obras na linha?|It was the Northern line at Bank.|Era a Northern line em Bank.
Was there another way to get there?|Havia outra maneira de lá chegar?|Yes, there were other routes.|Sim, havia outros percursos.
Are you travelling on the Northern line?|Vai viajar na Northern line?|That's the line I usually take.|É a linha que costumo apanhar.
Do you know about the work at Bank?|Sabe que há obras em Bank?|Yes, I'm looking for another route.|Sim, estou à procura de outro percurso.
Will you be travelling through Bank?|Vai passar por Bank?|I'll avoid that section for now.|Por agora vou evitar esse troço.
How will you check the route?|Como vai confirmar o percurso?|I'll use the map on my phone.|Vou usar o mapa no telemóvel.
Was that on the flight from Iceland?|Foi no voo vindo da Islândia?|Yes, we were flying to Manchester.|Sim, estávamos a voar para Manchester.
Was it already dark outside?|Já estava escuro lá fora?|Yes, it was a night flight.|Sim, era um voo noturno.
Where are we flying from tonight?|De onde partimos esta noite?|We're on our way from Iceland to Manchester.|Estamos a caminho de Manchester, vindos da Islândia.
What are those lights called?|Como se chamam aquelas luzes?|They're called the northern lights.|Chamam-se aurora boreal.
Will you tell us when there's more to see?|Vai avisar-nos quando houver mais para ver?|Of course. I'll keep everyone updated.|Claro. Vou manter todos informados.
Will we hear from you again before we land?|Voltaremos a ouvi-lo antes de aterrar?|Yes, I'll speak to you again before we arrive.|Sim, voltarei a falar convosco antes da chegada.`.split('\n')
// Converte as trocas suplementares em falas com a mesma estrutura das lições.
const additionalPairs=extensionPrompts.map(row=>{
 const [en,pt,reply,tr]=row.split('|')
 return [{en,pt},{en:reply,pt:tr}]
})
const clarifications=[
 ['Sorry, could you say that again?','Desculpe, pode repetir?'],
 ['Sorry, I missed that last bit.','Desculpe, não ouvi a última parte.'],
 ['Could you repeat that more slowly?','Pode repetir mais devagar?']
].map(([en,pt])=>({en,pt}))
// As três primeiras conversas de cada tempo são públicas no catálogo. A quarta abre no gerador.
for(const s of expansion){
 s.id=cases.length
 s.lessons=s.script.split('\n').map((row,position)=>{
  const [name,role,...pairs]=row.split('|')
  const time=Math.floor(position/4),number=position%4
  const idx=number===3?9+time:time*3+number
  const target=pairs[2].match(/\*([a-zé]+)/i)[1]
  const lines=[0,2,4,6].map(k=>({en:pairs[k].replace('*',''),pt:pairs[k+1]}))
  return {id:s.id+'-'+idx,scene:s.id,idx,name,role,lines,target,time}
 }).sort((a,b)=>a.idx-b.idx)
 cases.push(s)
}
// As extensões alternam contexto, esclarecimentos e repetição, sem mudar os factos do caso.
function expandLesson(s,t,n){
 const base=cases[s].lessons.filter(l=>l.time===t&&l.idx<12)[n%4]
 const lines=base.lines.slice(),round=Math.floor(n/4)
 const pair=additionalPairs[(s-4)*6+t*2+((n+round)%2)]
 const ask=clarifications[Math.floor(round/2)%3]
 let targetLine=1
 if(round%8>=2){
  const at=round%8<5?2:4
  lines.splice(at,0,ask,base.lines[at-1])
 }
 if(round%16<8)lines.push(...pair)
 else{lines.unshift(...pair);targetLine=3}
 return {...base,lines,targetLine,idx:12+n,generated:true,id:s+'-v'+t+'-'+n,name:base.name+' · '+(n+5)}
}
