/* [PROPOSTA] Esteira de 17 etapas: nomes, listas de notas e telas com passo a passo e tabelas. Dados fictícios.
   Célula: "a|b" duas linhas · "#s:" "#w:" "#e:" "#n:" tag · "!X" botão principal · "?X" secundário (vários separados por ;) */
(function () {
  var NOMES = ['Certificado digital', 'Entradas NF-e', 'Saídas NF-e e NFC-e', 'Serviços entrada NFS-e', 'Serviços tomados', 'Serviços saídas NFS-e', 'Serviços prestados', 'Retenções NFS-e', 'EFD-Reinf', 'DCTF Web', 'Apuração ICMS', 'ICMS-ST e DIFAL', 'CBS e IBS', 'Parcelamentos', 'CND e e-CAC', 'Guia e envio', 'Arquivo'];
  var E = [], V = '?Voltar';

/* Serviços prestados */
const np=['Conferir notas','Conferir retenções','Encerrar competência','Emitir guia'];
E.push({idx:6,titulo:'Serviços prestados',nomes:np,telas:[
{arq:'07a-prestados-notas',cur:0,intro:'2 notas precisam de você · as outras 62 foram conferidas',subs:['62 de 64 conferidas','R$ 600,00 retidos','Falta encerrar','Guia de R$ 2.280,00'],blocos:[
 {tabs:[['Todas',64],['Precisam de você',2],['Conferidas',62]]},
 {t:['Nota','Tomador','Valor','ISS retido','Situação na prefeitura','Ação'],w:'96px minmax(0,1.3fr) 100px minmax(0,1.3fr) 160px 290px',r:[
 ['NFS-e 2.354|Emissão 19/11','Supermercado Família · São Paulo|74.624.528/0001-31','R$ 6.500,00','Sem retenção|Tomador informou retenção que não está na nota','#w:Aguardando você','!Confirmar sem retenção;?Cancelar nota'],
 ['NFS-e 2.371|Emissão 26/11','Eletro Center · São Paulo|72.723.174/0001-25','R$ 3.200,00','Sem retenção|Nota substituída, a nova falta conferir','#w:Aguardando você','!Confirmar;?Cancelar nota'],
 ['NFS-e 2.311|Emissão 06/11','Construtora Horizonte · Guarulhos|22.171.346/0001-21','R$ 12.000,00','R$ 240,00','#s:Conferida pela plataforma','Nada a fazer'],
 ['NFS-e 2.347|Emissão 17/11','Hotel Mirante · Santos|64.898.349/0001-20','R$ 8.000,00','R$ 240,00','#s:Conferida pela plataforma','Nada a fazer'],
 ['NFS-e 2.362|Emissão 23/11','Logística Rota Certa · São Paulo|46.684.754/0001-34','R$ 4.000,00','R$ 120,00','#s:Conferida pela plataforma','Nada a fazer']]}],
 pe:'Mostrando 5 de 64 notas',botoes:[V,'?Tratar as 2 notas para seguir']},
{arq:'07b-prestados-retencoes',cur:1,intro:'ISS retido pelos tomadores, que sai da guia do passo 4',subs:['64 de 64 conferidas','R$ 600,00 retidos','Falta encerrar','Guia de R$ 2.280,00'],blocos:[
 {t:['Nota','Tomador','Base de cálculo','Alíquota','ISS retido'],w:'120px minmax(0,1fr) 170px 110px 150px',r:[
 ['NFS-e 2.311','Construtora Horizonte|Guarulhos · retenção pelo tomador','R$ 12.000,00','2%','R$ 240,00'],['NFS-e 2.347','Hotel Mirante|Santos · retenção pelo tomador','R$ 8.000,00','3%','R$ 240,00'],['NFS-e 2.362','Logística Rota Certa|São Paulo · responsabilidade do tomador','R$ 4.000,00','3%','R$ 120,00']],tot:['Total','','R$ 24.000,00','','R$ 600,00']}],
 pe:'Conferidas com as notas do passo 1',botoes:[V,'!Retenções conferidas, próximo']},
{arq:'07c-prestados-encerrar',cur:2,intro:'Encerrar informa à prefeitura que o mês está completo',subs:['64 de 64 conferidas','R$ 600,00 retidos','Falta encerrar','Guia de R$ 2.280,00'],blocos:[
 {kpi:[['Notas conferidas','64'],['Notas canceladas','0'],['Serviços prestados','R$ 96.000,00'],['ISS próprio a recolher','R$ 2.280,00']]},
 {check:'Confirmo que não há mais notas de serviços prestados por Mercado Boa Vista Ltda em novembro/2026. Depois de encerrar, uma nota nova só entra reabrindo a competência na prefeitura.'}],
 botoes:[V,'!Encerrar competência na prefeitura']},
{arq:'07d-prestados-guia',cur:3,intro:'Competência encerrada · falta emitir a guia',subs:['64 de 64 conferidas','R$ 600,00 retidos','Encerrada','Guia de R$ 2.280,00'],blocos:[
 {guia:{rot:'Valor da guia',valor:'R$ 2.280,00',cols:[['Tributo','ISS próprio · prestador'],['Competência','Novembro/2026'],['Vencimento','10/01/2027']],btn:'Emitir guia na prefeitura',lt:'O que a plataforma fez',log:[['06:10','Entrou na prefeitura com o certificado digital A1'],['06:11','Encontrou 64 notas de serviços prestados'],['06:12','Conferiu as 62 que batem com a escrituração'],['06:13','Calculou R$ 2.280,00 de ISS próprio']]}}],botoes:[V]}]});

/* Retenções */
const colsR=['Nota','Prestador','Valor','IRRF','CSRF','INSS','Situação','Ação'], wR='100px minmax(0,1.4fr) 100px 84px 90px 96px 176px 100px';
E.push({idx:7,titulo:'Retenções NFS-e',nomes:['Retenções nas entradas','Retenções nas saídas','Resumo por tributo','Gerar guias'],telas:[
{arq:'08a-retencoes-entradas',cur:0,intro:'O que a empresa reteve dos prestadores e precisa recolher',subs:['2 para confirmar','2 para confirmar','3 tributos','0 de 3 guias'],blocos:[
 {t:colsR,w:wR,r:[['NFS-e 889|10/11','Consultoria Alfa|Retenção que faltava lançar','R$ 9.500,00','R$ 142,50','R$ 441,75','—','#w:Aguardando você','!Confirmar'],
 ['NFS-e 4.877|07/11','Segurança Alerta|INSS de cessão de mão de obra','R$ 12.400,00','R$ 124,00','R$ 576,60','R$ 1.364,00','#w:Aguardando você','!Confirmar'],
 ['NFS-e 1.204|05/11','Limpeza Brilho Total','R$ 6.800,00','R$ 68,00','R$ 316,20','R$ 748,00','#s:Conferida pela plataforma','—'],
 ['NFS-e 3.115|03/11','Advocacia Souza & Lima','R$ 7.500,00','R$ 112,50','R$ 348,75','—','#s:Conferida pela plataforma','—'],
 ['NFS-e 640|04/11','Engenharia Prisma','R$ 11.200,00','R$ 168,00','R$ 520,80','—','#s:Conferida pela plataforma','—'],
 ['NFS-e 702|20/11','Marketing Criativo','R$ 4.000,00','R$ 60,00','R$ 186,00','—','#s:Conferida pela plataforma','—']],tot:['Total','','','R$ 675,00','R$ 2.390,10','R$ 2.112,00','R$ 5.177,10','']}],
 pe:'Valores vindos de Serviços entrada NFS-e',botoes:['?Confirme as 2 retenções pendentes']},
{arq:'08b-retencoes-saidas',cur:1,intro:'O que os tomadores retiveram, compensado na apuração da empresa',subs:['R$ 5.177,10 a recolher','2 para confirmar','3 tributos','0 de 3 guias'],blocos:[
 {t:['Nota','Tomador',...colsR.slice(2)],w:wR,r:[['NFS-e 2.347|17/11','Hotel Mirante|Retenção ainda não registrada','R$ 8.000,00','R$ 120,00','—','—','#w:Aguardando você','!Confirmar'],
 ['NFS-e 2.362|23/11','Logística Rota Certa|Retenção ainda não registrada','R$ 4.000,00','—','R$ 186,00','—','#w:Aguardando você','!Confirmar'],
 ['NFS-e 2.305|05/11','Construtora Horizonte','R$ 12.000,00','R$ 180,00','R$ 558,00','—','#s:Registrada pela plataforma','—'],
 ['NFS-e 2.354|19/11','Supermercado Família','R$ 6.500,00','—','R$ 302,25','—','#s:Registrada pela plataforma','—']],tot:['Total','','','R$ 300,00','R$ 1.046,25','—','R$ 1.346,25','']}],
 pe:'Valores vindos de Serviços saídas NFS-e',botoes:[V,'?Confirme as 2 retenções pendentes']},
{arq:'08c-retencoes-resumo',cur:2,intro:'O que foi retido nas entradas vira guia',subs:['R$ 5.177,10 a recolher','R$ 1.346,25 a compensar','3 tributos','0 de 3 guias'],blocos:[
 {t:['Tributo','Retido nas entradas','Sofrido nas saídas','Onde compensar','Guia a pagar'],w:'minmax(0,1.3fr) 170px 170px minmax(0,1.3fr) 130px',r:[['IRRF','R$ 675,00','R$ 300,00','Na apuração do IRPJ','R$ 675,00'],['CSRF · PIS, COFINS e CSLL','R$ 2.390,10','R$ 1.046,25','No PIS, COFINS e CSLL do mês','R$ 2.390,10'],['INSS retido','R$ 2.112,00','—','—','R$ 2.112,00']],tot:['Total','R$ 5.177,10','R$ 1.346,25','','R$ 5.177,10']}],
 pe:'Eventos da EFD-Reinf já montados pela plataforma',botoes:[V,'!Resumo conferido, gerar guias']},
{arq:'08d-retencoes-guias',cur:3,intro:'3 guias para gerar · total de R$ 5.177,10',subs:['R$ 5.177,10 a recolher','R$ 1.346,25 a compensar','Conferido','0 de 3 guias'],blocos:[
 {t:['Guia','O que recolhe','Valor','Vencimento','Ação'],w:'minmax(0,1fr) minmax(0,1.5fr) 120px 110px 130px',r:[['DARF de IRRF retido','Imposto de renda retido de prestadores','R$ 675,00','18/12','!Gerar guia'],['DARF de CSRF retida','PIS, COFINS e CSLL retidos na fonte (4,65%)','R$ 2.390,10','18/12','!Gerar guia'],['Guia de INSS retido','11% na cessão de mão de obra, pela DCTFWeb','R$ 2.112,00','18/12','!Gerar guia']]}],
 botoes:[V,'!Gerar todas as guias']}]});

/* EFD-Reinf */
const colsF=['Evento','O que informa','Registros','Base','Valor retido','Situação'];
E.push({idx:8,titulo:'EFD-Reinf',nomes:['Conferir eventos','Validar','Transmitir','Fechar e gerar guia'],telas:[
{arq:'09a-reinf-eventos',cur:0,intro:'Eventos montados a partir das retenções conferidas',subs:['R-2010 e R-4020','2 pendências','2 eventos','R$ 5.177,10'],blocos:[
 {t:colsF,w:'80px minmax(0,1fr) 90px 130px 130px 170px',r:[['R-1000','Informações do contribuinte','1','—','—','#n:Vigente desde 2019'],['R-1070','Processos administrativos e judiciais','0','—','—','#n:Sem processos'],['R-2010','INSS retido em serviços tomados|Segurança Alerta e Limpeza Brilho Total','2 notas','R$ 19.200,00','R$ 2.112,00','#s:Pronto para enviar'],['R-2020','INSS retido em serviços prestados','0','—','—','#n:Sem movimento'],['R-2055','Aquisição de produção rural','0','—','—','#n:Sem movimento'],['R-4010','Pagamentos a pessoa física','0','—','—','#n:Sem movimento'],['R-4020','IRRF e CSRF de pagamentos a pessoa jurídica|6 prestadores de serviço','6 notas','R$ 51.400,00','R$ 3.065,10','#w:2 pendências']],tot:['Total','','8 notas','R$ 70.600,00','R$ 5.177,10','']}],
 pe:'Totais conferidos com as retenções: R$ 5.177,10',botoes:['!Eventos conferidos, próximo']},
{arq:'09b-reinf-validar',cur:1,intro:'2 pendências impedem o envio · correção já sugerida',subs:['Conferidos','2 pendências','2 eventos','R$ 5.177,10'],blocos:[
 {t:['Verificação','Detalhe','Resultado','Ação'],w:'minmax(0,1fr) minmax(0,1.5fr) 160px 230px',r:[['R-4020 · natureza do rendimento','NFS-e 4.877 da Segurança Alerta está sem a natureza','#e:Impede o envio','!Aplicar a natureza sugerida'],['R-4020 · CNPJ do prestador','Marketing Criativo com CNPJ da matriz, nota emitida pela filial','#e:Impede o envio','!Usar o CNPJ da filial'],['Certificado digital','e-CNPJ A1 válido até 14/08/2027','#s:OK','—'],['Procuração e acesso à Receita','Conexão testada hoje às 06:00','#s:OK','—'],['R-1000 vigente','Informações do contribuinte já enviadas','#s:OK','—'],['Totais Reinf × retenções','R$ 5.177,10 nos dois lados','#s:OK','—'],['Período anterior','Outubro/2026 fechado em 14/11, sem pendências','#n:Informativo','—']]}],
 botoes:[V,'?Resolva as 2 pendências para seguir']},
{arq:'09c-reinf-transmitir',cur:2,intro:'Envio para a Receita com o certificado digital da empresa',subs:['Conferidos','Sem pendências','2 eventos','R$ 5.177,10'],blocos:[
 {t:['Evento','Conteúdo','Notas','Valor','Recibo','Situação'],w:'90px minmax(0,1fr) 90px 130px 170px 170px',r:[['R-2010','INSS retido','2','R$ 2.112,00','Assinado e pronto','#w:Aguardando envio'],['R-4020','IRRF e CSRF','6','R$ 3.065,10','Assinado e pronto','#w:Aguardando envio']]}],
 botoes:[V,'!Transmitir 2 eventos para a Receita']},
{arq:'09d-reinf-fechar',cur:3,intro:'Eventos aceitos · falta fechar o período',subs:['Conferidos','Sem pendências','2 eventos aceitos','R$ 5.177,10'],blocos:[
 {guia:{rot:'Total da guia',valor:'R$ 5.177,10',cols:[['Fechamento','R-2099 e R-4099'],['Destino','DCTFWeb']],table:{t:['Tributo','Valor','Origem'],w:'minmax(0,1fr) 130px 90px',r:[['INSS retido','R$ 2.112,00','R-2010'],['IRRF','R$ 675,00','R-4020'],['CSRF · PIS, COFINS e CSLL','R$ 2.390,10','R-4020']]},btn:'Enviar fechamento R-2099 e R-4099',lt:'Histórico do período',log:[['06:20','Montou R-2010 e R-4020 a partir das retenções'],['09:12','Transmitiu os 2 eventos · recibos salvos']]}}],botoes:[V]}]});

/* DCTF Web */
const ok='#s:Confere com a folha', okR='#s:Confere com as retenções';
E.push({idx:9,titulo:'DCTF Web',nomes:['Conferir débitos','Créditos','Transmitir','Emitir DARF'],telas:[
{arq:'10a-dctf-debitos',cur:0,intro:'Débitos recebidos do eSocial e da Reinf',subs:['1 diferença','1 decisão','Declaração original','R$ 40.951,10'],blocos:[
 {t:['Débito','Origem','Valor declarado','Valor esperado','Conferência'],w:'minmax(0,1fr) 100px 150px 150px 220px',r:[['Contribuição patronal (20%)','eSocial','R$ 17.600,00','R$ 17.600,00',ok],['RAT ajustado pelo FAP','eSocial','R$ 1.760,00','R$ 1.760,00',ok],['Outras entidades (terceiros)','eSocial','R$ 5.104,00','R$ 5.104,00',ok],['Contribuição dos segurados','eSocial','R$ 8.420,00','R$ 8.407,60','#w:Diferença de R$ 12,40'],['IRRF sobre salários','eSocial','R$ 3.150,00','R$ 3.150,00',ok],['INSS retido de prestadores','Reinf','R$ 2.112,00','R$ 2.112,00',okR],['IRRF de prestadores','Reinf','R$ 675,00','R$ 675,00',okR],['CSRF · PIS, COFINS e CSLL','Reinf','R$ 2.390,10','R$ 2.390,10',okR]],tot:['Total de débitos','','R$ 41.211,10','R$ 41.198,70','']},
 {aviso:'<b>Diferença de R$ 12,40 nos segurados.</b> Um empregado admitido em 28/11 tem desconto diferente no eSocial.',btn:'?Avisar o departamento pessoal;!Confirmar o valor do eSocial'}],
 pe:'8 débitos · 2 origens',botoes:['?Resolva a diferença para seguir']},
{arq:'10b-dctf-creditos',cur:1,intro:'O que reduz o saldo a pagar',subs:['8 débitos conferidos','1 decisão','Declaração original','R$ 40.951,10'],blocos:[
 {t:['Crédito','Detalhe','Valor','Situação','Ação'],w:'minmax(0,1fr) minmax(0,1.5fr) 120px 180px 190px',r:[['Salário-família','2 empregados com direito, informado pelo eSocial','− R$ 260,00','#s:Deduzido','—'],['Salário-maternidade','Nenhum afastamento no mês','R$ 0,00','#n:Sem valor','—'],['Pagamento a maior em outubro','DARF pago com R$ 38,20 a mais, via PER/DCOMP','R$ 38,20','#w:Decida o que fazer','!Guardar para depois'],['Retenções sofridas (INSS)','Nenhuma nas notas de serviço prestado','R$ 0,00','#n:Sem valor','—'],['Débitos suspensos','Nenhum processo judicial ou administrativo','R$ 0,00','#n:Sem valor','—']]}],
 pe:'Débitos R$ 41.211,10 − créditos R$ 260,00 = <b>R$ 40.951,10 a pagar</b>',botoes:[V,'?Decida sobre o crédito para seguir']},
{arq:'10c-dctf-transmitir',cur:2,intro:'Declaração assinada com o certificado digital da empresa',subs:['8 débitos conferidos','R$ 260,00 deduzidos','Declaração original','R$ 40.951,10'],blocos:[
 {kpi:[['Tipo','Original','mensal'],['Débitos','R$ 41.211,10'],['Créditos','R$ 260,00'],['Saldo a pagar','R$ 40.951,10']]}],pe:'Pronta para transmitir',botoes:[V,'!Transmitir declaração']},
{arq:'10d-dctf-darf',cur:3,intro:'Um DARF único com todos os débitos da declaração',subs:['8 débitos conferidos','R$ 260,00 deduzidos','Recibo salvo','R$ 40.951,10'],blocos:[
 {guia:{rot:'Valor do DARF',valor:'R$ 40.951,10',cols:[['Período','Novembro/2026'],['Débitos','8 códigos'],['Vencimento','30/12/2026']],table:{t:['Composição','Valor'],w:'minmax(0,1fr) 140px',r:[['Previdência (patronal, RAT, terceiros e segurados)','R$ 32.884,00'],['Menos salário-família','− R$ 260,00'],['IRRF sobre salários','R$ 3.150,00'],['Retenções da Reinf (INSS, IRRF e CSRF)','R$ 5.177,10']],tot:['Total','R$ 40.951,10']},btn:'Emitir DARF',lt:'Histórico do período',log:[['06:30','Recebeu o fechamento do eSocial (S-1299)'],['06:31','Recebeu o fechamento da Reinf'],['09:40','Transmitiu a DCTFWeb · recibo salvo']]}}],botoes:[V]}]});

/* Apuração ICMS */
const abas=[['Saídas',5],['Entradas',5],['Outros créditos',7],['Outros débitos',3]];
const colsC=(v)=>['CFOP','Descrição','Valor contábil','Base de cálculo',v,'Isentas / não trib.','Outras'], wC='60px minmax(0,1fr) 140px 140px 130px 130px 120px';
const si=['10 CFOPs','2 para aprovar','Saldo devedor R$ 13.275,00','R$ 13.275,00'];
E.push({idx:10,titulo:'Apuração de ICMS',nomes:['Resumo por CFOP','Ajustes','Livro de apuração','Emitir guia'],telas:[
{arq:'11a1-icms-cfop-saidas',cur:0,intro:'Notas auditadas, agrupadas por CFOP',subs:si,blocos:[{tabs:abas},
 {t:colsC('ICMS debitado'),w:wC,r:[['5.102','Venda de mercadoria adquirida de terceiros','R$ 1.520.000,00','R$ 1.350.000,00','R$ 243.000,00','R$ 170.000,00','—'],['5.405','Venda de mercadoria com ST (substituído)','R$ 210.000,00','—','—','—','R$ 210.000,00'],['6.102','Venda interestadual de mercadoria de terceiros','R$ 380.000,00','R$ 380.000,00','R$ 45.600,00','—','—'],['6.108','Venda interestadual a não contribuinte','R$ 15.714,29','R$ 15.714,29','R$ 1.100,00','—','—'],['6.404','Venda interestadual com ST já retido','R$ 284.285,71','—','—','—','R$ 284.285,71']],tot:['Total','','R$ 2.410.000,00','R$ 1.745.714,29','R$ 289.700,00','R$ 170.000,00','R$ 494.285,71']}],
 pe:'Conferidos com o SPED',botoes:['!CFOPs conferidos, próximo']},
{arq:'11a2-icms-cfop-entradas',cur:0,intro:'Notas auditadas, agrupadas por CFOP',subs:si,blocos:[{tabs:[abas[1],abas[0],abas[2],abas[3]]},
 {t:colsC('ICMS creditado'),w:wC,r:[['1.102','Compra para comercialização','R$ 1.420.000,00','R$ 1.300.000,00','R$ 234.000,00','R$ 120.000,00','—'],['1.403','Compra para comercialização com ST','R$ 85.000,00','—','—','—','R$ 85.000,00'],['1.551','Compra de bem para o ativo imobilizado','R$ 5.016,67','—','—','—','R$ 5.016,67'],['1.556','Compra de material de uso e consumo','R$ 12.400,00','—','—','—','R$ 12.400,00'],['2.102','Compra interestadual para comercialização','R$ 317.583,33','R$ 317.583,33','R$ 38.110,00','—','—']],tot:['Total','','R$ 1.840.000,00','R$ 1.617.583,33','R$ 272.110,00','R$ 120.000,00','R$ 102.416,67']}],
 pe:'Conferidos com o SPED',botoes:['!CFOPs conferidos, próximo']},
{arq:'11a3-icms-outros-creditos',cur:0,intro:'Créditos que não vêm das notas de entrada',subs:si,blocos:[{tabs:[abas[2],abas[0],abas[1],abas[3]]},
 {t:['Linha','Documento','Descrição','Origem','Valor','Situação'],w:'60px 130px minmax(0,1fr) 220px 100px 190px',r:[['006','CIAP · bem 1','Empilhadeira elétrica · parcela 14 de 48','Controle do CIAP','R$ 620,00','#w:Aprovar no passo 2'],['006','CIAP · bem 2','Câmara fria · parcela 9 de 48','Controle do CIAP','R$ 410,00','#w:Aprovar no passo 2'],['006','CIAP · bem 3','Sistema de prateleiras · parcela 3 de 48','Controle do CIAP','R$ 150,00','#w:Aprovar no passo 2'],['007','NF-e 10.452','Estorno: alíquota destacada 18%, correta 12%','Auditoria de saídas','R$ 918,00','#s:Lançado pela plataforma'],['007','NF-e 10.488','Estorno: produto isento com ICMS de 4%','Auditoria de saídas','R$ 312,00','#s:Lançado pela plataforma'],['007','NF-e 10.503','Estorno: redução de base da cesta básica','Auditoria de saídas','R$ 451,00','#s:Lançado pela plataforma'],['007','NF-e 10.577','Estorno: nota cancelada na SEFAZ','Auditoria de saídas','R$ 286,00','#s:Lançado pela plataforma']],tot:['Total','','Linha 006: R$ 1.180,00 · Linha 007: R$ 1.967,00','','R$ 3.147,00','']}],
 botoes:['!CFOPs conferidos, próximo']},
{arq:'11b-icms-ajustes',cur:1,intro:'2 ajustes lançados pela plataforma · 2 precisam da sua aprovação',subs:si,blocos:[
 {t:['Tipo de ajuste','Código','Descrição','Valor','Situação','Ação'],w:'190px 90px minmax(0,1fr) 120px 190px 100px',r:[['Outros débitos|Linha 002','SP000207','NFC-e 88.120 incluída na escrituração|Auditoria de saídas','R$ 42,00','#s:Lançado pela plataforma','—'],['Estorno de débitos|Linha 007','SP000299','Alíquota, isenção e redução corrigidas e 1 nota cancelada|Auditoria de saídas','R$ 1.967,00','#s:Lançado pela plataforma','—'],['Estorno de créditos|Linha 003','SP010399','Crédito tomado em uso e consumo|Auditoria de entradas','R$ 1.240,00','#w:Aguardando você','!Aprovar'],['Outros créditos|Linha 006','SP020719','Crédito do ativo imobilizado (CIAP)|Controle do CIAP','R$ 1.180,00','#w:Aguardando você','!Aprovar']]}],
 pe:'<button class="button-secondary size-s style-outline">+ Incluir ajuste manual</button>',botoes:[V,'?Aprove os 2 ajustes para seguir']},
{arq:'11c-icms-livro',cur:2,intro:'Formato do livro e do registro E110 do SPED',subs:['10 CFOPs conferidos','4 ajustes lançados','Saldo devedor R$ 13.275,00','R$ 13.275,00'],blocos:[
 {t:['Linha','Descrição','Novembro/2026','Outubro/2026'],w:'60px minmax(0,1fr) 170px 170px',r:[['001','Por saídas com débito do imposto','R$ 289.700,00','R$ 254.300,00'],['002','Outros débitos','R$ 42,00','R$ 0,00'],['003','Estorno de créditos','R$ 1.240,00','R$ 800,00'],['004','<b>Subtotal dos débitos</b>','<b>R$ 290.982,00</b>','R$ 255.100,00'],['005','Por entradas com crédito do imposto','R$ 272.110,00','R$ 256.370,00'],['006','Outros créditos','R$ 1.180,00','R$ 1.180,00'],['007','Estorno de débitos','R$ 1.967,00','R$ 0,00'],['008','<b>Subtotal dos créditos</b>','<b>R$ 275.257,00</b>','R$ 257.550,00'],['009','Saldo credor do período anterior','R$ 2.450,00','R$ 0,00'],['010','<b>Total dos créditos</b>','<b>R$ 277.707,00</b>','R$ 257.550,00'],['011','<b>Saldo devedor (004 − 010)</b>','<b>R$ 13.275,00</b>','R$ 0,00'],['012','Deduções','R$ 0,00','R$ 0,00'],['013','<b>Imposto a recolher</b>','<b>R$ 13.275,00</b>','R$ 0,00'],['014','<b>Saldo credor a transportar</b>','<b>R$ 0,00</b>','R$ 2.450,00']]},
 {t:['Livro fiscal','Conteúdo','Gerar'],w:'280px minmax(0,1fr) 260px',r:[['Registro de Entradas','342 notas · ICMS creditado R$ 272.110,00','?Gerar PDF;?Gerar Excel'],['Registro de Saídas','5.148 notas · ICMS debitado R$ 289.700,00','?Gerar PDF;?Gerar Excel'],['Registro de Apuração do ICMS','Linhas 001 a 014','?Gerar PDF;?Gerar Excel']]}],
 pe:'Saldo devedor de R$ 13.275,00 · apuração aberta',botoes:[V,'!Fechar a apuração']},
{arq:'11d-icms-guia',cur:3,intro:'Apuração fechada · falta emitir a guia',subs:['10 CFOPs conferidos','4 ajustes lançados','Apuração fechada','R$ 13.275,00'],blocos:[
 {guia:{rot:'Valor da guia',valor:'R$ 13.275,00',cols:[['Referência','Novembro/2026'],['Código de receita','046-2'],['Vencimento','30/12/2026']],btn:'Emitir GARE',lt:'Obrigações ligadas a esta apuração',log:[['EFD ICMS/IPI · bloco E','Pronto para gerar'],['Saldo credor a transportar','R$ 0,00'],['ICMS-ST e DIFAL','Próxima etapa']]}}],botoes:[V]}]});

/* ICMS-ST */
const colsN=['Nota','Destinatário','Produto · NCM','MVA','Base ST','ICMS-ST','Situação','Ação'];
E.push({idx:11,titulo:'ICMS-ST e DIFAL',nomes:['Resumo por estado','Notas com ST','Livro de apuração ST','Emitir guias'],telas:[
{arq:'12a-st-estados',cur:0,intro:'Cada estado de destino tem a sua apuração e a sua guia',subs:['SP e MG','2 para aprovar','R$ 7.252,00 a recolher','0 de 2 guias'],blocos:[
 {t:['UF','Inscrição de substituto','Notas','Base de cálculo ST','ICMS próprio','ICMS-ST retido','Devoluções','Guia'],w:'44px minmax(0,1fr) 60px 150px 120px 130px 100px 130px',r:[['SP','Própria · operações internas','86','R$ 118.844,44','R$ 15.280,00','R$ 6.112,00','R$ 0,00','GARE-ICMS ST'],['MG','Sem inscrição no estado','1','R$ 12.666,67','R$ 1.140,00','R$ 1.140,00','R$ 0,00','GNRE por nota']],tot:['Total','','87','R$ 131.511,11','R$ 16.420,00','R$ 7.252,00','R$ 0,00','']}],
 pe:'Notas com ST vindas das saídas, já auditadas',botoes:['!Resumo conferido, próximo']},
{arq:'12b-st-notas',cur:1,intro:'2 notas recalculadas precisam da sua aprovação',subs:['SP e MG','2 para aprovar','R$ 7.252,00 a recolher','0 de 2 guias'],blocos:[
 {t:colsN,w:'84px minmax(0,1.3fr) minmax(0,1fr) 60px 100px 90px 140px 90px',r:[['NF-e 10.520','Distribuidora Vale Sul · MG|Saiu sem ICMS-ST destacado','Bebidas · 2202.10.00','33,33%','R$ 12.666,67','R$ 1.140,00','#w:Aguardando você','!Aprovar'],['NF-e 10.611','Mercado Bom Preço · SP|MVA de outubro usada na nota','Limpeza · 3402.20.00','45,00%','R$ 8.990,00','R$ 412,20','#w:Aguardando você','!Aprovar'],['NF-e 10.405','Padaria Grão Dourado · SP','Biscoitos · 1905.31.00','40,00%','R$ 6.300,00','R$ 324,00','#s:Confere','—'],['NF-e 10.433','Restaurante Sabor da Casa · SP','Bebidas · 2202.10.00','40,00%','R$ 11.200,00','R$ 576,00','#s:Confere','—'],['NF-e 10.497','Auto Peças Norte · SP','Limpeza · 3402.20.00','45,00%','R$ 4.350,00','R$ 216,00','#s:Confere','—'],['NF-e 10.560','Supermercado Família · SP','Biscoitos · 1905.31.00','40,00%','R$ 14.700,00','R$ 756,00','#s:Confere','—']]}],
 pe:'Mostrando 6 de 87 notas',botoes:[V,'?Aprove as 2 notas para seguir']},
{arq:'12c-st-livro',cur:2,intro:'Uma coluna por estado, no formato do registro E210',subs:['SP e MG','87 notas conferidas','R$ 7.252,00 a recolher','0 de 2 guias'],blocos:[
 {t:['Descrição','SP','MG'],w:'minmax(0,1fr) 220px 220px',r:[['Saldo credor do período anterior','R$ 0,00','R$ 0,00'],['Devoluções de mercadorias com ST','R$ 0,00','R$ 0,00'],['Ressarcimentos','R$ 0,00','R$ 0,00'],['Outros créditos de ST','R$ 0,00','R$ 0,00'],['<b>Total dos créditos</b>','<b>R$ 0,00</b>','<b>R$ 0,00</b>'],['ICMS-ST retido','R$ 6.112,00','R$ 1.140,00'],['Outros débitos de ST','R$ 0,00','R$ 0,00'],['<b>Total dos débitos</b>','<b>R$ 6.112,00</b>','<b>R$ 1.140,00</b>'],['<b>Saldo devedor</b>','<b>R$ 6.112,00</b>','<b>R$ 1.140,00</b>'],['Deduções','R$ 0,00','R$ 0,00'],['<b>ICMS-ST a recolher</b>','<b>R$ 6.112,00</b>','<b>R$ 1.140,00</b>'],['Saldo credor de ST a transportar','R$ 0,00','R$ 0,00']]}],
 pe:'<span style="display:flex;gap:8px"><button class="button-secondary size-s style-outline">Gerar PDF</button><button class="button-secondary size-s style-outline">Gerar Excel</button></span>',botoes:[V,'!Fechar a apuração de ST']},
{arq:'12d-st-guias',cur:3,intro:'2 guias para emitir · total de R$ 7.252,00',subs:['SP e MG','87 notas conferidas','Apuração fechada','0 de 2 guias'],blocos:[
 {t:['UF','Guia','O que recolhe','Valor','Vencimento','Ação'],w:'44px 210px minmax(0,1fr) 120px 100px 120px',r:[['SP','GARE-ICMS ST · São Paulo','Apuração mensal das 86 notas com ST','R$ 6.112,00','30/12','!Emitir guia'],['MG','GNRE · Minas Gerais','NF-e 10.520, sem inscrição de substituto em MG','R$ 1.140,00','30/12','!Emitir guia']]}],
 botoes:[V,'!Emitir todas as guias']}]});

/* CBS e IBS */
E.push({idx:12,titulo:'CBS e IBS',nomes:['Débitos e créditos','Conformidade','Apuração por tributo','Confirmar'],telas:[
{arq:'13a-cbs-debitos',cur:0,intro:'CBS 0,9% e IBS 0,1% destacados nas notas em 2026, em teste',subs:['5.602 documentos','2 pendências','R$ 4.799,60 apurados','R$ 0,00 a pagar'],blocos:[
 {t:['Documentos','Base de cálculo','CBS · 0,9%','IBS estadual · 0,05%','IBS municipal · 0,05%'],w:'minmax(0,1fr) 160px 130px 170px 170px',r:[['<b>Débitos</b>','','','',''],['Saídas NF-e e NFC-e · 5.148 notas','R$ 2.410.000,00','R$ 21.690,00','R$ 1.205,00','R$ 1.205,00'],['Saídas NFS-e · 64 notas','R$ 96.000,00','R$ 864,00','R$ 48,00','R$ 48,00'],['<b>Créditos</b>','','','',''],['Entradas NF-e · 342 notas','R$ 1.840.000,00','R$ 16.560,00','R$ 920,00','R$ 920,00'],['Entradas NFS-e · 48 notas','R$ 186.040,00','R$ 1.674,36','R$ 93,02','R$ 93,02']],tot:['Saldo (débitos − créditos)','','R$ 4.319,64','R$ 239,98','R$ 239,98']}],
 botoes:['!Valores conferidos, próximo']},
{arq:'13b-cbs-conformidade',cur:1,intro:'2 pendências podem tirar a dispensa de recolhimento',subs:['5.602 documentos','2 pendências','R$ 4.799,60 apurados','R$ 0,00 a pagar'],blocos:[
 {t:['Verificação','Detalhe','Resultado','Ação'],w:'minmax(0,1fr) minmax(0,1.5fr) 190px 210px',r:[['Destaque nas NFC-e','2 NFC-e do caixa 3 saíram sem o grupo de IBS e CBS','#e:Pode tirar a dispensa','!Emitir notas de ajuste'],['Classificação tributária (cClassTrib)','1 produto com código inválido no cadastro','#e:Pode tirar a dispensa','!Corrigir o cadastro'],['Destaque nas NF-e de saída','1.208 notas com os grupos preenchidos','#s:OK','—'],['Destaque nas NFS-e de saída','64 notas no padrão nacional','#s:OK','—'],['CST de IBS e CBS','Coerente com as operações','#s:OK','—'],['Créditos nas entradas','342 NF-e e 48 NFS-e com destaque','#s:OK','—'],['Fornecedores do Simples','28 notas sem destaque, como previsto','#s:OK','—']]}],
 botoes:[V,'?Resolva as 2 pendências para seguir']},
{arq:'13c-cbs-tributo',cur:2,intro:'Saldo da plataforma comparado com a apuração assistida do governo',subs:['5.602 documentos','Tudo em conformidade','R$ 4.799,60 apurados','R$ 0,00 a pagar'],blocos:[
 {t:['Tributo','Débitos','Créditos','Saldo apurado','Apuração assistida','Conferência'],w:'minmax(0,1fr) 140px 140px 140px 160px 120px',r:[['CBS · federal','R$ 22.554,00','R$ 18.234,36','R$ 4.319,64','R$ 4.319,64','#s:Confere'],['IBS · estadual (SP)','R$ 1.253,00','R$ 1.013,02','R$ 239,98','R$ 239,98','#s:Confere'],['IBS · municipal (São Paulo)','R$ 1.253,00','R$ 1.013,02','R$ 239,98','R$ 239,98','#s:Confere']],tot:['Total','R$ 25.060,00','R$ 20.260,40','R$ 4.799,60','R$ 4.799,60','']}],
 pe:'<span style="display:flex;gap:8px"><button class="button-secondary size-s style-outline">Gerar PDF</button><button class="button-secondary size-s style-outline">Gerar Excel</button></span>',botoes:[V,'!Apuração conferida, próximo']},
{arq:'13d-cbs-confirmar',cur:3,intro:'Com as obrigações acessórias cumpridas, não há guia a pagar em 2026',subs:['5.602 documentos','Tudo em conformidade','R$ 4.799,60 apurados','R$ 0,00 a pagar'],blocos:[
 {guia:{rot:'Valor a pagar',valor:'R$ 0,00',cols:[['Apurado','R$ 4.799,60'],['Situação','Dispensado no ano de teste']],btn:'Confirmar apuração de novembro',lt:'Para acompanhar',log:[['Alíquotas de teste 2026','CBS 0,9% · IBS 0,1%'],['Acumulado no ano','R$ 52.410,30 apurados'],['Pago no ano','R$ 0,00']]}}],botoes:[V]}]});


/* Serviços tomados */
var nt = ['Acatar notas', 'Conferir retenções', 'Encerrar competência', 'Emitir guia'];
var acatada = '#s:Acatada pela plataforma', voce = '#w:Aguardando você';
E.push({ idx: 4, nomes: nt, telas: [
  { arq: 't1', cur: 0, intro: '2 notas precisam de você · as outras 46 foram acatadas', subs: ['46 de 48 acatadas', 'R$ 303,00 retidos', 'Falta encerrar', 'Guia de R$ 303,00'], blocos: [
    { tabs: [['Todas', 48], ['Precisam de você', 2], ['Acatadas', 46]] },
    { t: ['Nota', 'Prestador', 'Valor', 'ISS retido', 'Situação na prefeitura', 'Ação'], w: '96px minmax(0,1.5fr) 100px minmax(0,1.2fr) 160px 270px', r: [
      ['NFS-e 1.204|Emissão 05/11', 'Limpeza Brilho Total · Osasco|12.111.222/0001-33', 'R$ 6.800,00', 'R$ 136,00|Prestador não informou a retenção', voce, '!Acatar com retenção;?Recusar'],
      ['NFS-e 3.402|Emissão 18/11', 'Manutenção Predial Fortes · São Paulo|15.444.555/0001-66', 'R$ 5.150,00', 'R$ 103,00|Escriturada hoje pela plataforma', voce, '!Acatar;?Recusar'],
      ['NFS-e 15.230|Emissão 12/11', 'TI Nuvem Serviços · Barueri|14.333.444/0001-55', 'R$ 3.200,00', 'R$ 64,00', acatada, 'Nada a fazer'],
      ['NFS-e 4.877|Emissão 07/11', 'Segurança Alerta · São Paulo|13.222.333/0001-44', 'R$ 12.400,00', 'Sem retenção', acatada, 'Nada a fazer'],
      ['NFS-e 889|Emissão 10/11', 'Consultoria Alfa · São Paulo|54.608.796/0001-78', 'R$ 9.500,00', 'Sem retenção', acatada, 'Nada a fazer'],
      ['NFS-e 702|Emissão 20/11', 'Marketing Criativo · São Paulo|16.555.666/0001-77', 'R$ 4.000,00', 'Sem retenção', acatada, 'Nada a fazer']] }],
    pe: 'Mostrando 6 de 48 notas', botoes: [V, '?Tratar as 2 notas para seguir'] },
  { arq: 't2', cur: 1, intro: 'Retenções que vão para a guia do passo 4', subs: ['48 de 48 acatadas', 'R$ 303,00 retidos', 'Falta encerrar', 'Guia de R$ 303,00'], blocos: [
    { t: ['Nota', 'Prestador', 'Base de cálculo', 'Alíquota', 'ISS retido'], w: '120px minmax(0,1fr) 170px 110px 150px', r: [['NFS-e 1.204', 'Limpeza Brilho Total|Osasco · limpeza e conservação', 'R$ 6.800,00', '2%', 'R$ 136,00'], ['NFS-e 3.402', 'Manutenção Predial Fortes|São Paulo · responsabilidade do tomador', 'R$ 5.150,00', '2%', 'R$ 103,00'], ['NFS-e 15.230', 'TI Nuvem Serviços|Barueri · fora do cadastro municipal', 'R$ 3.200,00', '2%', 'R$ 64,00']], tot: ['Total', '', 'R$ 15.150,00', '', 'R$ 303,00'] }],
    pe: 'Conferidas com as notas acatadas no passo 1', botoes: [V, '!Retenções conferidas, próximo'] },
  { arq: 't3', cur: 2, intro: 'Encerrar informa à prefeitura que o mês está completo', subs: ['48 de 48 acatadas', 'R$ 303,00 retidos', 'Falta encerrar', 'Guia de R$ 303,00'], blocos: [
    { kpi: [['Notas acatadas', '48'], ['Notas recusadas', '0'], ['Serviços tomados', 'R$ 186.040,00'], ['ISS retido a recolher', 'R$ 303,00']] },
    { check: 'Confirmo que não há mais notas de serviços tomados para {emp} em novembro/2026. Depois de encerrar, uma nota nova só entra reabrindo a competência na prefeitura.' }],
    botoes: [V, '!Encerrar competência na prefeitura'] },
  { arq: 't4', cur: 3, intro: 'Competência encerrada · falta emitir a guia', subs: ['48 de 48 acatadas', 'R$ 303,00 retidos', 'Encerrada', 'Guia de R$ 303,00'], blocos: [
    { guia: { rot: 'Valor da guia', valor: 'R$ 303,00', cols: [['Tributo', 'ISS retido · tomador'], ['Competência', 'Novembro/2026'], ['Vencimento', '10/01/2027']], btn: 'Emitir guia na prefeitura', lt: 'O que a plataforma fez', log: [['06:02', 'Entrou na prefeitura com o certificado digital A1'], ['06:03', 'Encontrou 48 notas de serviços tomados em novembro'], ['06:05', 'Acatou as 46 notas que conferem com a escrituração'], ['06:05', 'Calculou R$ 303,00 de ISS retido em 3 notas']] } }],
    pe: 'Depois de emitida: baixar PDF, copiar a linha digitável, enviar ao cliente ou agendar o pagamento', botoes: [V] }] });

/* ICMS: quarta aba do resumo por CFOP */
E.filter(function (e) { return e.idx === 10; })[0].telas.splice(3, 0, { arq: '11a4', cur: 0, intro: 'Notas auditadas, agrupadas por CFOP', subs: ['10 CFOPs', '2 para aprovar', 'Saldo devedor R$ 13.275,00', 'R$ 13.275,00'], blocos: [{ tabs: [['Outros débitos', 3], ['Saídas', 5], ['Entradas', 5], ['Outros créditos', 7]] },
  { t: ['Linha', 'Documento', 'Descrição', 'Valor', 'Situação'], w: '60px 130px minmax(0,1fr) 120px 200px', r: [['002', 'NFC-e 88.120', 'Venda no balcão incluída na escrituração', 'R$ 42,00', '#s:Lançado pela plataforma'], ['003', 'NF-e 2.210', 'Estorno: crédito tomado em uso e consumo', 'R$ 820,00', '#w:Aprovar no passo 2'], ['003', 'NF-e 2.388', 'Estorno: crédito tomado em uso e consumo', 'R$ 420,00', '#w:Aprovar no passo 2']] }],
  botoes: ['!CFOPs conferidos, próximo'] });

/* etapas de tela única */
function unica(idx, t) { t.cur = 0; E.push({ idx: idx, telas: [t] }); }
unica(0, { arq: 'cert', intro: 'É com ele que a plataforma busca notas, transmite declarações e consulta certidões', blocos: [
  { kpi: [['Vencimento', '14/08/2027'], ['Dias restantes', '236'], ['Tipo', 'e-CNPJ A1'], ['Situação', 'Válido']] },
  { t: ['Onde é usado', 'Para quê', 'Última conexão', 'Situação'], w: 'minmax(0,1fr) minmax(0,1.6fr) 160px 140px', r: [['SEFAZ', 'Busca das notas de entrada e de saída', 'Hoje, 06:00', '#s:Conectado'], ['Prefeitura', 'Notas de serviço e guias de ISS', 'Hoje, 06:02', '#s:Conectado'], ['e-CAC', 'Certidões, caixa postal e parcelamentos', 'Hoje, 06:05', '#s:Conectado'], ['EFD-Reinf e DCTF Web', 'Transmissão das declarações', 'Hoje, 06:05', '#s:Conectado']] }],
  pe: 'Última verificação: hoje, 08:12', botoes: ['?Trocar certificado'] });
unica(13, { arq: 'parc', intro: '1 parcela em atraso · 5 parcelamentos ativos', blocos: [
  { tabs: [['Todos', 5], ['Federal', 3], ['Estadual', 2]] },
  { t: ['Parcelamento', 'Órgão', 'Parcelas', 'Parcela do mês', 'Saldo devedor', 'Situação', 'Ação'], w: 'minmax(0,1.4fr) 110px 90px 120px 120px 190px 150px', r: [
    ['Parcelamento simplificado', 'Receita Federal', '14 de 60', 'R$ 3.420,50', 'R$ 157.343,00', '#s:Em dia', '?Emitir guia'],
    ['Transação tributária', 'PGFN', '8 de 120', 'R$ 1.180,00', 'R$ 132.160,00', '#s:Em dia', '?Emitir guia'],
    ['Parcelamento ordinário', 'Receita Federal', '58 de 60', 'R$ 940,00', 'R$ 1.880,00', '#n:Faltam 2 parcelas', '?Emitir guia'],
    ['ICMS declarado', 'SEFAZ-SP', '22 de 60', 'R$ 2.150,00', 'R$ 81.700,00', '#s:Em dia', '?Emitir guia'],
    ['Auto de infração', 'SEFAZ-SP', '5 de 36', 'R$ 1.630,00', 'R$ 50.530,00', '#e:1 parcela em atraso', '!Emitir atrasada']] }],
  pe: 'Três parcelas sem pagamento cancelam o parcelamento', botoes: [V] });
unica(14, { arq: 'cnd', intro: '1 certidão negada · pendência de GFIP em 08/2026', blocos: [
  { tabs: [['Certidões', 6], ['Regularidade fiscal', 3], ['Caixa postal e DTE', 4]] },
  { t: ['Certidão', 'Órgão', 'Emitida em', 'Validade', 'Situação', 'Ação'], w: 'minmax(0,1.3fr) minmax(0,1fr) 110px 110px 190px 160px', r: [
    ['CND federal', 'Receita Federal e PGFN', '—', '—', '#e:Negada', '!Ver pendência'],
    ['CND estadual', 'SEFAZ-SP', '17/11/2026', '15/01/2027', '#s:Negativa', '?Baixar'],
    ['CND municipal', 'Prefeitura de São Paulo', '20/09/2026', '29/12/2026', '#w:Vence em 1 dia', '!Emitir nova'],
    ['CRF do FGTS', 'Caixa', '01/12/2026', '30/12/2026', '#s:Regular', '?Baixar'],
    ['CNDT trabalhista', 'Justiça do Trabalho', '03/07/2026', '30/12/2026', '#s:Negativa', '?Baixar'],
    ['Falência e concordata', 'Tribunal de Justiça', '10/10/2026', '10/01/2027', '#s:Negativa', '?Baixar']] }],
  botoes: [V] });
unica(15, { arq: 'guias', intro: '3 guias prontas para enviar', blocos: [
  { tabs: [['Todas', 5], ['A pagar', 4], ['Vencendo em 3 dias', 3], ['Não enviadas', 3], ['Pagas', 1]] },
  { sel: 1, t: ['Guia', 'Esfera', 'Vencimento', 'Valor', 'Origem', 'Situação', 'Ações'], w: 'minmax(0,1.6fr) 80px 100px 110px minmax(0,.8fr) 120px 170px', r: [
    ['GARE-ICMS|Novembro/2026', 'Estadual', '29/12|vence amanhã', 'R$ 18.420,35', 'Apuração ICMS', '#w:Não enviada', '?Baixar;?Enviar'],
    ['GARE-ICMS ST e DIFAL|Novembro/2026', 'Estadual', '28/12|vence hoje', 'R$ 6.112,00', 'ICMS-ST', '#w:Não enviada', '?Baixar;?Enviar'],
    ['Parcelamento · 14ª parcela|Dezembro/2026', 'Federal', '30/12|em 2 dias', 'R$ 3.420,50', 'Parcelamentos', '#w:Não enviada', '?Baixar;?Enviar'],
    ['Guia de ISS retido|Novembro/2026', 'Municipal', '10/01|em 13 dias', 'R$ 303,00', 'Serviços tomados', '#n:Enviada', '?Baixar;?Enviar'],
    ['DARF DCTFWeb|Novembro/2026', 'Federal', '18/12|paga', 'R$ 40.951,10', 'DCTF Web', '#s:Paga', '?Baixar;?Enviar']] },
  { canal: ['E-mail', 'WhatsApp', 'Portal do cliente', 'Banco ou ERP'] }],
  pe: 'Para financeiro@boavista.com.br', botoes: [V, '?Enviar 2 guias'] });
unica(16, { arq: 'arq', intro: 'Tudo o que a plataforma gerou e recebeu · 2 documentos faltando', blocos: [
  { kpi: [['Arquivos', '12.480'], ['Em novembro', '1.236'], ['Vencendo', '2'], ['Faltando', '2']] },
  { tabs: [['Todos', 6], ['SPED e declarações', 3], ['Guias e comprovantes', 1], ['XML', 1], ['Societário', 1]] },
  { t: ['Arquivo', 'Referência', 'Enviado por', 'Validade', 'Tamanho', 'Ações'], w: 'minmax(0,1.6fr) 130px minmax(0,1fr) 110px 100px 170px', r: [
    ['XML das notas de saída|XML', '11/2026', 'Plataforma', '—', '4,8 MB', '?Ver;?Baixar'],
    ['EFD ICMS/IPI|SPED e declarações', '11/2026', 'Plataforma', '—', '1,2 MB', '?Ver;?Baixar'],
    ['Recibo EFD-Reinf|SPED e declarações', '11/2026', 'Plataforma', '—', '61 KB', '?Ver;?Baixar'],
    ['Recibo DCTF Web|SPED e declarações', '11/2026', 'Plataforma', '—', '212 KB', '?Ver;?Baixar'],
    ['Guia de ICMS|Guias e comprovantes', '11/2026', 'Plataforma', '29/12/2026', '84 KB', '?Ver;?Baixar'],
    ['Contrato social|Societário', '2024', 'Cliente', '—', '640 KB', '?Ver;?Baixar']] },
  { aviso: '<b>2 documentos faltam:</b> extrato bancário de novembro e procuração eletrônica renovada.', btn: '!Pedir ao cliente' }],
  botoes: [V] });

/* ---------- listas de notas das etapas de auditoria ---------- */
var LISTA = {};
function lista(nome, colData, colQuem, colDoc, total, rows) { LISTA[nome] = { data: colData, quem: colQuem, doc: colDoc, total: total, r: rows }; }
/* [nota, emissão, data, nome, cnpj, xml, livro, cor, divergência, detalhe, sugestão, ação, aviso ou null] */
lista('Saídas NF-e e NFC-e', 'Data de saída', 'Destinatário', 'SPED', 23, [
  ['4.488', '06/11', '06/11/2026', 'Mercearia Estrela', '30.696.163/0001-83', 'Cancelada na SEFAZ', 'Escriturada como normal', 'error', 'Cancelada depois da apuração', 'Débito ainda na apuração', 'Refazer a apuração', 'Revisar', 1],
  ['4.502 a 4.504', '07/11', '07/11/2026', 'Não informado', 'Série 1', 'não recebido', 'não escriturado', 'alert', 'Faltam na numeração', 'Três notas sem registro', 'Buscar na SEFAZ e escriturar', 'Aplicar', 0],
  ['4.512', '08/11', '08/11/2026', 'Supermercado Família', '74.624.528/0001-31', 'R$ 7.800,00 · ICMS 18%', 'R$ 7.800,00 · ICMS 18%', 'alert', 'Redução sem percentual', 'Base reduzida sem o percentual', 'Informar o percentual do cadastro', 'Aplicar', 2],
  ['10.488', '05/11', '05/11/2026', 'Padaria Trigo Dourado', '12.345.111/0001-02', 'R$ 3.120,00 · ICMS 4%', 'R$ 3.120,00 · ICMS 4%', 'alert', 'Produto isento', 'Destacado 4%, correto 0%', 'Estornar R$ 125 e marcar o produto como isento', 'Aplicar', null],
  ['88.120', '18/11', '18/11/2026', 'Consumidor final · loja', 'Venda no balcão', 'R$ 236,00 · ICMS 18%', 'não encontrada', 'error', 'Não escriturada', 'NFC-e fora do SPED', 'Escriturar e somar R$ 42 de débito', 'Aplicar', null],
  ['4.470', '01/11', '01/11/2026', 'Auto Peças Norte', '56.789.012/0001-34', 'R$ 12.600,00 · ICMS 18%', 'R$ 12.600,00 · ICMS 18%', 'success', 'ICMS correto', 'Destacado 18%, correto 18%', 'Nada a fazer', 'Ver', null]]);
lista('Entradas NF-e', 'Data de entrada', 'Fornecedor', 'SPED', 23, [
  ['12.044', '10/11', '12/11/2026', 'Distribuidora Alfa', '11.222.333/0001-81', 'R$ 8.310,00 · ICMS 18%', 'não encontrada', 'error', 'Sem lançamento', 'Chegou pelo XML e não foi lançada', 'Lançar a nota na escrituração', 'Aplicar', 0],
  ['9.871', '02/11', '04/11/2026', 'Atacado Bom Preço', '30.696.163/0001-83', 'CFOP 5.102', 'CFOP 5.102', 'alert', 'CFOP de venda em compra', 'Compra para revenda', 'Trocar para 1.102', 'Aplicar', 1],
  ['9.902', '05/11', '07/11/2026', 'Atacado Bom Preço', '30.696.163/0001-83', 'CFOP 5.102', 'CFOP 5.102', 'alert', 'CFOP de venda em compra', 'Compra para revenda', 'Trocar para 1.102', 'Aplicar', 1],
  ['9.915', '03/11', '06/11/2026', 'Indústria Nordeste', '22.333.444/0001-55', 'R$ 4.210,00 · sem CBS', 'sem crédito', 'alert', 'Sem crédito de CBS', 'Classificação do item em branco', 'Usar a classificação do cadastro', 'Aplicar', 2],
  ['9.860', '01/11', '03/11/2026', 'Comercial Pires', '45.111.222/0001-10', 'R$ 2.480,00 · ICMS 18%', 'R$ 2.480,00 · ICMS 18%', 'success', 'Nota correta', 'XML e SPED iguais', 'Nada a fazer', 'Ver', null]]);
lista('Serviços entrada NFS-e', 'Data', 'Prestador', 'Escrituração', 48, [
  ['311', '04/11', '06/11/2026', 'Limpeza Total', '12.111.222/0001-33', 'Prefeitura: R$ 6.800,00', 'sem retenção de INSS', 'alert', 'INSS não informado', 'Cessão de mão de obra', 'Informar a retenção de 11%', 'Aplicar', 0],
  ['305', '03/11', '05/11/2026', 'Engenharia Prisma', '14.222.333/0001-12', 'Prefeitura: ISS 5%', 'ISS 5%', 'alert', 'Alíquota diferente', 'O município cobra 3%', 'Ajustar a alíquota para 3%', 'Aplicar', 1],
  ['298', '02/11', '04/11/2026', 'Marketing Criativo', '16.555.666/0001-77', 'Prefeitura: 1 nota', '2 lançamentos', 'error', 'Nota duplicada', 'Aparece duas vezes na declaração', 'Remover a duplicidade', 'Aplicar', 2],
  ['15.230', '12/11', '13/11/2026', 'TI Nuvem Serviços', '14.333.444/0001-55', 'Prefeitura: R$ 3.200,00', 'R$ 3.200,00', 'success', 'Nota correta', 'Valores iguais', 'Nada a fazer', 'Ver', null]]);
lista('Serviços saídas NFS-e', 'Data', 'Tomador', 'Escrituração', 64, [
  ['2.354', '19/11', '19/11/2026', 'Supermercado Família', '74.624.528/0001-31', 'Prefeitura: R$ 6.500,00', 'sem retenção', 'alert', 'Retenção informada pelo tomador', 'Não está na nota', 'Confirmar sem retenção', 'Revisar', 0],
  ['2.371', '26/11', '26/11/2026', 'Eletro Center', '72.723.174/0001-25', 'Prefeitura: substituída', 'nota antiga', 'error', 'Nota substituída', 'A nova falta escriturar', 'Escriturar a nota nova', 'Aplicar', 1],
  ['2.311', '06/11', '06/11/2026', 'Construtora Horizonte', '22.171.346/0001-21', 'Prefeitura: R$ 12.000,00', 'R$ 12.000,00', 'success', 'Nota correta', 'Valores iguais', 'Nada a fazer', 'Ver', null]]);

/* ---------- desenho ---------- */
var T = { s: 'type-success', w: 'type-alert', e: 'type-error', n: 'type-neutral' };
var est = {}; /* estado por empresa e etapa: { cur, aba, max, feito: {chave: texto} } */
function estado(nome, emp) { var k = emp + '|' + nome; return est[k] || (est[k] = { cur: 0, aba: 0, max: 0, feito: {} }); }
function achar(nome) { var i = NOMES.indexOf(nome); return E.filter(function (e) { return e.idx === i; })[0]; }
function tg(c, t) { return '<span class="tags ' + c + '">' + t + '</span>'; }
var SIM = /^(Acatar|Confirmar|Aprovar|Aplicar)/, NAO = /^(Recusar|Cancelar nota)/;
function bt(x, attr) { var p = x[0] === '!', r = x.slice(1), tom = /data-es-linha/.test(attr || '') ? (SIM.test(r) ? ' pv-sim' : NAO.test(r) ? ' pv-nao' : '') : ''; return '<button type="button" class="' + (p ? 'button-primary size-s style-fill' : 'button-secondary size-s style-outline') + tom + '" ' + (attr || '') + '>' + r + '</button>'; }
function cel(v, k) {
  v = String(v);
  if (v[0] === '#') return v.split(';').map(function (x) { return tg(T[x[1]], x.slice(3)); }).join(' ');
  if (v[0] === '!' || v[0] === '?') return '<span class="es-acoes">' + v.split(';').map(function (x) { return bt(x, k ? 'data-es-linha="' + k + '"' : ''); }).join('') + '</span>';
  if (v.indexOf('|') > -1) { var p = v.split('|'); return '<div class="es-a">' + p[0] + '</div><div class="es-b">' + p[1] + '</div>'; }
  return v;
}
function pendente(linha) { return linha.some(function (c) { return /^#[we]:/.test(c); }) && linha.some(function (c) { return /^[!?]/.test(c); }); }
function espera(r) { return r.some(function (c) { return /^#[we]:/.test(c); }) && r.some(function (c) { return /^[!?]/.test(c); }); }
function tabela(b, ch, feito, sel) {
  var w = (b.sel ? '20px ' : '') + b.w;
  var h = '<div class="es-tab" role="table" style="--es-cols:' + w + '"><div class="es-lin es-cab" role="row">' + (b.sel ? '<span></span>' : '') + b.t.map(function (c) { return '<span role="columnheader">' + c + '</span>'; }).join('') + '</div>';
  b.r.forEach(function (r, i) {
    var k = ch + ':' + i, f = feito[k], cs = r, pend = espera(r);
    if (sel === 'Precisam de você' && !pend) return;
    if ((sel === 'Acatadas' || sel === 'Conferidas') && pend && !f) return;
    if (f) {
      var temTag = r.some(function (c) { return /^#/.test(c); });
      cs = r.map(function (c) { if (/^#/.test(c)) return '#s:' + f; if (/^[!?]/.test(c)) return temTag ? 'Nada a fazer' : '#s:' + f; return c; });
    }
    h += '<div class="es-lin' + (f && pend ? ' pv-ok' : pend ? ' pv-voce' : '') + '" role="row">' + (b.sel ? '<span><label class="checkbox-label"><input type="checkbox" aria-label="Selecionar guia"' + (i < 2 ? ' checked' : '') + '><span class="checkbox"></span></label></span>' : '') + cs.map(function (c) { return '<span role="cell">' + cel(c, k) + '</span>'; }).join('') + '</div>';
  });
  if (b.tot) h += '<div class="es-lin es-tot" role="row">' + (b.sel ? '<span></span>' : '') + b.tot.map(function (c) { return '<span role="cell">' + c + '</span>'; }).join('') + '</div>';
  return h + '</div>';
}
function tomAba(n) { return n === 'Precisam de você' ? 'tm-a' : /^(Acatadas|Conferidas)$/.test(n) ? 'tm-v' : 'tm-n'; }
function abasDe(tabs, ok, rec) {
  var precisa = tabs.filter(function (t) { return t[0] === 'Precisam de você'; })[0];
  if (!precisa) return tabs;
  return [precisa].concat(tabs.filter(function (t) { return t !== precisa && t[0] !== 'Todas'; }), tabs.filter(function (t) { return t[0] === 'Todas'; }))
    .map(function (t) { return [t[0], t === precisa ? t[1] - ok - rec : /^(Acatadas|Conferidas)$/.test(t[0]) ? t[1] + ok : t[1]]; });
}
function bloco(b, ch, feito, emp, ok, sel, rec) {
  if (b.kpi && rec) b = { kpi: b.kpi.map(function (k) { return k[0] === 'Notas acatadas' ? [k[0], String(k[1] - rec)] : k[0] === 'Notas recusadas' ? [k[0], String(+k[1] + rec)] : k; }) };
  if (b.kpi) return '<div class="es-kpis">' + b.kpi.map(function (k) { return '<div class="es-caixa es-kpi">' + k[0] + '<strong>' + k[1] + '</strong>' + (k[2] || '') + '</div>'; }).join('') + '</div>';
  if (b.tabs) { var abas = abasDe(b.tabs, ok || 0, rec || 0); return '<div class="es-abas" role="tablist">' + abas.map(function (t, i) { var on = sel ? t[0] === sel : i === 0; return '<button type="button" role="tab" class="' + tomAba(t[0]) + (t[0] === 'Precisam de você' && t[1] ? ' tem-item' : '') + '" aria-selected="' + on + '" data-es-aba="' + t[0] + '">' + t[0] + tg('type-neutral', t[1]) + '</button>'; }).join('') + '</div>'; }
  if (b.t) return tabela(b, ch, feito, sel);
  if (b.check) return '<label class="es-caixa es-check checkbox-label"><input type="checkbox"><span class="checkbox"></span><span>' + b.check.replace('{emp}', emp).replace('Mercado Boa Vista Ltda', emp) + '</span></label>';
  if (b.aviso) return feito[ch] ? '<div class="messagebox-horizontal type-success"><div class="container"><p class="titulo">Resolvido e registrado</p><p class="descricao">' + feito[ch] + '</p></div></div>'
    : '<div class="es-aviso"><span>' + b.aviso + '</span><span class="es-acoes">' + b.btn.split(';').map(function (x) { return bt(x, 'data-es-aviso="' + ch + '"'); }).join('') + '</span></div>';
  if (b.canal) return '<div class="es-canal">Enviar por<div class="toggle-group" role="group">' + b.canal.map(function (c, i) { return '<button type="button" class="toggle-button" aria-selected="' + (i === 0) + '" data-es-canal>' + c + '</button>'; }).join('') + '</div></div>';
  if (b.guia) {
    var g = b.guia;
    return '<div class="es-guia"><div class="es-caixa es-guia-v"><div class="es-guia-top"><div>' + g.rot + '<strong>' + g.valor + '</strong></div><span>' + g.cols.map(function (c) { return '<div>' + c[0] + '<b>' + c[1] + '</b></div>'; }).join('') + '</span></div>'
      + (g.table ? tabela(g.table, ch + 'g', feito) : '')
      + (feito[ch] ? '' : '<div>' + bt('!' + g.btn, 'data-es-guia="' + ch + '"') + '</div>')
      + '</div><div class="es-caixa es-log"><b>' + g.lt + '</b>' + g.log.map(function (l) { return '<div><small>' + l[0] + '</small>' + l[1] + '</div>'; }).join('') + '</div></div>';
  }
  return '';
}
function passos(nomes, subs, cur, max) {
  return '<ol class="es-passos">' + nomes.map(function (n, i) {
    var cls = i === cur ? 'atual' : (i < max ? 'feito' : 'depois');
    return '<li class="' + cls + '"><button type="button" data-es-passo="' + i + '"' + (i > max ? ' disabled' : '') + (i === cur ? ' aria-current="step"' : '') + '><i>' + (cls === 'feito' ? '✓' : i + 1) + '</i><span>' + n + '<small>' + subs[i] + '</small></span></button></li>';
  }).join('') + '</ol>';
}
function faixa(tom, ic, titulo, desc, acoes) { return '<div class="es-faixa' + (tom ? ' t-' + tom : '') + '" role="status"><span class="rt-ic" aria-hidden="true">' + ic + '</span><div><b>' + titulo + '</b>' + desc + '</div>' + (acoes ? '<span class="es-faixa-ac">' + acoes + '</span>' : '') + '</div>'; }
/* linhas que esperavam decisão e já foram resolvidas na tela */
function resolvidas(t, s) { var n = 0, total = 0, rec = 0; t.blocos.forEach(function (b, j) { if (b.t && !b.sel) b.r.forEach(function (r, i) { if (espera(r)) { total++; var f = s.feito[t.arq + j + ':' + i]; if (f) { n++; if (/^Recusada/.test(f)) rec++; } } }); }); return { n: n, total: total, rec: rec }; }
function recusadas(s) { return Object.keys(s.feito).filter(function (k) { return /^Recusada/.test(s.feito[k]); }).length; }
function temFiltro(t) { return t.blocos.some(function (b) { return b.tabs && b.tabs.some(function (x) { return x[0] === 'Precisam de você'; }); }); }
function faixaDaGuia(t, s) {
  var f = '';
  t.blocos.forEach(function (b, j) {
    if (!b.guia) return;
    var ch = t.arq + j, g = b.guia, est = s.guia && s.guia[ch], venc = g.cols.filter(function (c) { return c[0] === 'Vencimento'; })[0];
    if (est === 'andando') f = faixa('andando', '', 'Enviando para o órgão responsável…', 'Leva alguns segundos. Você pode continuar usando a tela.');
    else if (est === 'erro') f = faixa('erro', '!', 'A prefeitura não respondeu', 'Nenhuma guia foi emitida.' + (venc ? ' O vencimento é ' + venc[1] + '.' : ''), '<button type="button" class="rt-bt" data-es-avisar>Avisar quando voltar</button><button type="button" class="rt-bt p" data-es-guia="' + ch + '">Tentar de novo</button>');
    else if (s.feito[ch]) f = /^Emitir/.test(g.btn) ? faixa('', '✓', 'Guia emitida', g.valor + (venc ? ' · vence em ' + venc[1] : '') + '.', '<button type="button" class="rt-bt" data-es-retorno="PDF baixado">Baixar PDF</button><button type="button" class="rt-bt" data-es-retorno="Linha digitável copiada">Copiar linha digitável</button><button type="button" class="rt-bt p" data-es-enviar="' + g.valor + '">Enviar ao cliente</button>') : faixa('', '✓', 'Feito e registrado', g.btn + ' · hoje.');
  });
  return f;
}
function atualDe(e, s) { var v = e.telas.filter(function (t) { return t.cur === s.cur; }); return { vars: v, t: v[Math.min(s.aba, v.length - 1)] }; }
function pendencias(nome, emp) {
  var e = achar(nome); if (!e) return 0;
  var s = estado(nome, emp), t = atualDe(e, s).t, n = 0;
  t.blocos.forEach(function (b, j) {
    if (b.t && !b.sel) b.r.forEach(function (r, i) { if (pendente(r) && !s.feito[t.arq + j + ':' + i]) n++; });
    if (b.aviso && /^<b>Diferença/.test(b.aviso) && !s.feito[t.arq + j]) n++;
  });
  return n;
}
function html(nome, ctx) {
  var e = achar(nome), s = estado(nome, ctx.emp), t = atualDe(e, s).t;
  var n = pendencias(nome, ctx.emp), ultimo = !e.nomes || s.cur === e.nomes.length - 1;
  var res = resolvidas(t, s), intro = t.intro, subs = t.subs, filtra = temFiltro(t), sel = filtra ? (s.sel || 'Precisam de você') : null;
  var rec = recusadas(s), ok = res.n - res.rec;
  if (res.n || rec) {
    intro = intro.replace(/^(\d+) notas precisam de você · as outras (\d+) foram (\w+)$/, function (m, a, b, verbo) { var falta = a - res.n, total = +b + ok, fora = res.rec ? ', ' + res.rec + (res.rec > 1 ? ' recusadas' : ' recusada') : ''; return falta ? falta + (falta > 1 ? ' notas precisam' : ' nota precisa') + ' de você · ' + total + ' ' + verbo + fora : res.rec ? total + ' notas ' + verbo + fora : 'As ' + total + ' notas estão ' + verbo; });
    if (subs) subs = subs.map(function (x, i) { return i ? x : x.replace(/^(\d+) de (\d+) (acatadas|conferidas)$/, function (m, a, b, v) { return (res.total ? +a + ok : +a - rec) + ' de ' + b + ' ' + v; }); });
  }
  var h = '<div class="es-cabeca">' + tg('type-neutral', 'Você confere') + '<span>' + intro + '</span></div>';
  if (e.nomes) { s.max = Math.max(s.max, s.cur); h += passos(e.nomes, subs, s.cur, s.max); }
  if (filtra && res.total && res.n === res.total) h += faixa('', '✓', 'Tudo resolvido neste passo', 'Você pode seguir para o próximo.');
  h += faixaDaGuia(t, s);
  h += t.blocos.map(function (b, j) { return bloco(b, t.arq + j, s.feito, ctx.emp, ok, sel, res.total ? res.rec : rec); }).join('');
  var btns = t.botoes.map(function (x) {
    if (x === V) return ctx.primeira && s.cur === 0 ? '' : bt(x, 'data-es-volta');
    if (x === '?Trocar certificado') return bt(x, 'data-emp-acao="certificado"');
    if (!n && /^\?(Tratar|Resolva|Aprove|Decida|Confirme)/.test(x)) x = '!Próximo passo';
    return bt(x, 'data-es-segue');
  }).join('');
  if (ultimo) btns += bt('!' + (ctx.proxima ? 'Avançar para ' + ctx.proxima : 'Concluir empresa'), 'data-es-etapa');
  var pe = t.pe || '';
  if (sel && sel !== 'Todas') t.blocos.forEach(function (b, j) { if (b.t && !b.sel) pe = pe.replace(/^Mostrando \d+/, 'Mostrando ' + b.r.filter(function (r, i) { return sel === 'Precisam de você' ? espera(r) : !espera(r) || (s.feito[t.arq + j + ':' + i] && !/^Recusada/.test(s.feito[t.arq + j + ':' + i])); }).length); });
  h += '<div class="es-pe"><span>' + pe + '</span><span class="es-acoes">' + btns + '</span></div>';
  return '<div class="es">' + h + '</div>';
}
function linhaDe(t, chave) {
  var achada = null;
  t.blocos.forEach(function (b, j) {
    var tab = b.t ? b : b.guia && b.guia.table, ch = t.arq + j + (b.t ? '' : 'g');
    if (tab) tab.r.forEach(function (r, i) { if (ch + ':' + i === chave) achada = r; });
  });
  return achada;
}
function decideLinha(a, t, s, ctx) {
  var r = a.textContent.trim(), chave = a.getAttribute('data-es-linha'), linha = linhaDe(t, chave) || [];
  if (/^(Ver|Baixar|Ver pendência)$/.test(r)) return;
  var parte = function (c) { return String(c || '').split('|')[0]; }, doc = parte(linha[0]);
  var nota = /^NF/.test(doc), alvoTxt = nota ? 'a ' + doc : doc;
  var aplica = function (texto, titulo, desc) {
    s.feito[chave] = texto; ctx.redesenha();
    window.RETORNO.aviso(titulo, desc, 'Desfazer', function () { delete s.feito[chave]; ctx.redesenha(); });
  };
  var itens = [parte(linha[1]), parte(linha[2])].filter(function (x) { return x && x !== '—' && !/^[#!?]/.test(x); });
  if (NAO.test(r)) {
    var cancela = /^Cancelar/.test(r);
    window.RETORNO.dialogo({ tom: 'perigo', titulo: (cancela ? 'Cancelar ' : 'Recusar ') + alvoTxt + '?', texto: 'A nota sai da escrituração de novembro e o registro vai para a prefeitura.', lista: itens, campos: window.RETORNO.campo('Motivo (obrigatório)', ['Serviço não contratado', 'Valor errado', 'Nota duplicada', 'Outro']), motivo: true, cancelar: 'Manter a nota', ok: cancela ? 'Cancelar nota' : 'Recusar nota' }, function (m) { aplica('Recusada e registrada', doc + (cancela ? ' cancelada' : ' recusada'), 'Motivo: ' + (m[0] || 'não informado') + '.'); });
    return;
  }
  if (SIM.test(r)) {
    var verbo = r.split(' ')[0], retido = nota && /^R\$/.test(parte(linha[3])) ? 'ISS retido de ' + parte(linha[3]) + ' entra na guia' : '';
    var feitoTxt = { Acatar: 'Acatada por você', Confirmar: 'Confirmada por você', Aprovar: 'Aprovada por você', Aplicar: 'Aplicada por você' }[verbo];
    window.RETORNO.dialogo({ titulo: (nota ? r.replace(verbo, verbo + ' a ' + doc) : r + ': ' + doc) + '?', texto: linha[3] && /\|/.test(linha[3]) ? String(linha[3]).split('|')[1] + '.' : 'Confira os dados antes de continuar.', lista: retido ? itens.concat(retido) : itens, ok: r }, function () { aplica(feitoTxt, doc + ' · ' + feitoTxt.toLowerCase(), retido ? retido + '.' : 'Registrado na escrituração.'); });
    return;
  }
  var texto = /^Gerar/.test(r) ? 'Guia gerada' : /^Emitir/.test(r) ? 'Emitida' : /^Enviar/.test(r) ? 'Enviada' : 'Resolvido';
  aplica(texto, texto === 'Resolvido' ? 'Registrado' : texto, doc + '.');
}
/* emissão com diálogo e andamento; em Serviços tomados a primeira tentativa falha para mostrar o retorno de erro */
function emiteGuia(ch, nome, t, s, ctx) {
  var g = null; t.blocos.forEach(function (b, j) { if (b.guia && t.arq + j === ch) g = b.guia; }); if (!g) return;
  s.guia = s.guia || {};
  if (s.guia[ch] === 'andando') return;
  var anda = function () {
    s.guia[ch] = 'andando'; ctx.redesenha();
    setTimeout(function () {
      if (nome === 'Serviços tomados' && !s.falhou) { s.falhou = true; s.guia[ch] = 'erro'; }
      else { s.guia[ch] = 'ok'; s.feito[ch] = 1; }
      if (document.querySelector('[data-screen="02-empresa"].is-active')) ctx.redesenha();
    }, 1800);
  };
  if (s.guia[ch] === 'erro') { anda(); return; }
  var emitir = /^Emitir/.test(g.btn);
  window.RETORNO.dialogo({ titulo: g.btn + (emitir ? ' · ' + g.valor : '') + '?', texto: 'A plataforma usa o certificado digital da empresa.', lista: g.cols.map(function (c) { return c[0] + ': ' + c[1]; }), ok: g.btn }, anda);
}
/* devolve true quando o clique foi tratado; ctx.redesenha(), ctx.avanca() e ctx.volta() vêm da tela */
function clique(ev, nome, ctx) {
  var e = achar(nome); if (!e) return false;
  var s = estado(nome, ctx.emp), at = atualDe(e, s), vars = at.vars, t = at.t, a;
  var alvo = function (sel) { a = ev.target.closest(sel); return a; };
  if (alvo('[data-es-passo]')) { s.cur = +a.getAttribute('data-es-passo'); s.aba = 0; }
  else if (alvo('[data-es-aba]')) {
    var rot = a.getAttribute('data-es-aba'), ix = -1;
    if (temFiltro(t)) { s.sel = rot; ctx.redesenha(); return true; }
    vars.forEach(function (v, i) { if (v.blocos[0].tabs && v.blocos[0].tabs[0][0] === rot) ix = i; });
    if (vars.length > 1 && ix > -1) s.aba = ix;
    else { a.parentNode.querySelectorAll('[data-es-aba]').forEach(function (x) { x.setAttribute('aria-selected', String(x === a)); }); return true; }
  }
  else if (alvo('[data-es-canal]')) { a.parentNode.querySelectorAll('[data-es-canal]').forEach(function (x) { x.setAttribute('aria-selected', String(x === a)); }); return true; }
  else if (alvo('[data-es-linha]')) { decideLinha(a, t, s, ctx); return true; }
  else if (alvo('[data-es-aviso]')) s.feito[a.getAttribute('data-es-aviso')] = a.textContent.trim();
  else if (alvo('[data-es-guia]')) { emiteGuia(a.getAttribute('data-es-guia'), nome, t, s, ctx); return true; }
  else if (alvo('[data-es-enviar]')) {
    var valor = a.getAttribute('data-es-enviar');
    window.RETORNO.dialogo({ titulo: 'Enviar a guia ao cliente?', texto: ctx.emp + ' recebe a guia de ' + valor + ' e o vencimento.', campos: window.RETORNO.campo('Enviar por', ['E-mail', 'WhatsApp']), motivo: true, ok: 'Enviar guia' }, function (por) { window.RETORNO.aviso('Guia enviada', 'O cliente recebeu por ' + (por[0] || 'e-mail') + '.'); });
    return true;
  }
  else if (alvo('[data-es-retorno]')) { window.RETORNO.aviso(a.getAttribute('data-es-retorno'), 'Guia de ' + nome + '.'); return true; }
  else if (alvo('[data-es-avisar]')) { window.RETORNO.aviso('Combinado', 'Você recebe um aviso quando a prefeitura responder.'); return true; }
  else if (alvo('[data-es-volta]')) { if (s.cur > 0) { s.cur--; s.aba = 0; s.sel = null; } else { ctx.volta(); return true; } }
  else if (alvo('[data-es-etapa]')) {
    var falta = pendencias(nome, ctx.emp); ctx.avanca(falta);
    if (!falta) window.RETORNO.aviso(nome + ' concluído', 'Etapa ' + (NOMES.indexOf(nome) + 1) + ' de ' + NOMES.length + (ctx.proxima ? '. Agora: ' + ctx.proxima + '.' : '.'));
    return true;
  }
  else if (alvo('[data-es-segue]')) {
    var n = pendencias(nome, ctx.emp), vai = function () {
      if (e.nomes && s.cur < e.nomes.length - 1) { s.cur++; s.aba = 0; s.sel = null; ctx.redesenha(); return; }
      t.blocos.forEach(function (b, j) { if (b.t) b.r.forEach(function (x, i) { if (b.sel ? i < 2 : x.some(function (c) { return /^!Gerar/.test(c); })) s.feito[t.arq + j + ':' + i] = b.sel ? 'Enviada' : 'Guia gerada'; }); });
      ctx.redesenha();
    };
    if (/^Encerrar competência/.test(a.textContent.trim())) {
      var marca = a.closest('.es').querySelector('.es-check input');
      if (marca && !marca.checked) return true;
      window.RETORNO.dialogo({ titulo: 'Encerrar novembro/2026 na prefeitura?', texto: 'Depois de encerrar, uma nota nova só entra reabrindo a competência.', lista: (t.blocos.filter(function (b) { return b.kpi; })[0] || { kpi: [] }).kpi.map(function (k) { return k[0] + ': ' + k[1]; }), cancelar: 'Voltar e revisar', ok: 'Encerrar competência' }, function () { vai(); window.RETORNO.aviso('Competência encerrada', 'Novembro/2026 informado à prefeitura. Falta emitir a guia.'); });
      return true;
    }
    if (n && window.__confirmaIgnorar) window.__confirmaIgnorar(vai); else vai();
    return true;
  }
  else return false;
  ctx.redesenha(); return true;
}
window.ESTEIRA = { nomes: NOMES, lista: LISTA, tem: function (n) { return !!achar(n); }, html: html, clique: clique, pendencias: pendencias };
})();

/* filtro da esteira por tipo de problema, no alto à direita da trilha */
(function () {
  var tela = document.querySelector('[data-screen="02-empresa"]'); if (!tela) return;
  var TIPOS = [['todas', 'Todas'], ['feito', 'Concluídas'], ['aviso', 'Com aviso'], ['bloq', 'Bloqueadas'], ['fila', 'Na fila']];
  var filtro = 'todas', agendado = false;
  function tipoDe(li) {
    var c = li.classList;
    if (c.contains('atual') || c.contains('ign')) return 'aviso';
    if (c.contains('feito')) return 'feito';
    return c.contains('critico') ? 'bloq' : 'fila';
  }
  function aplica() {
    agendado = false;
    var nav = tela.querySelector('.faixa-etapas'); if (!nav) return;
    var itens = [].slice.call(nav.querySelectorAll('.le-it')), n = { todas: itens.length };
    itens.forEach(function (li) {
      var t = tipoDe(li); n[t] = (n[t] || 0) + 1;
      var fora = filtro !== 'todas' && t !== filtro;
      if (li.classList.contains('es-fora') !== fora) li.classList.toggle('es-fora', fora);
    });
    var chave = filtro + TIPOS.map(function (x) { return n[x[0]] || 0; }).join('.');
    var cap = nav.querySelector('.es-filtro');
    if (cap && cap.getAttribute('data-chave') === chave) return;
    if (!cap) { cap = document.createElement('div'); cap.className = 'tabs size-s capsula es-filtro'; cap.setAttribute('role', 'tablist'); cap.setAttribute('aria-label', 'Filtrar etapas'); nav.appendChild(cap); }
    cap.setAttribute('data-chave', chave);
    cap.innerHTML = TIPOS.map(function (x) { var tom = { feito: 'tm-v', aviso: 'tm-a', bloq: 'tm-r' }[x[0]] || 'tm-n'; return '<span class="tab ' + tom + (n[x[0]] ? ' tem-item' : '') + '" role="tab" tabindex="0" data-es-filtro="' + x[0] + '" aria-selected="' + (filtro === x[0]) + '"><span>' + x[1] + '<span class="tab-n">' + (n[x[0]] || 0) + '</span></span></span>'; }).join('');
  }
  function agenda() { if (!agendado) { agendado = true; setTimeout(aplica, 0); } }
  function escolhe(ev) { var t = ev.target.closest('[data-es-filtro]'); if (!t) return; ev.preventDefault(); ev.stopPropagation(); filtro = t.getAttribute('data-es-filtro'); aplica(); }
  tela.addEventListener('click', escolhe, true);
  tela.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') escolhe(ev); }, true);
  new MutationObserver(agenda).observe(tela, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  agenda();
})();
