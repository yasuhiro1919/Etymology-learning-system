/* ============================================================
   data.js — 語彙データ
   ============================================================ */

const ROOTS = [
  {
    id:'port', root:'port', meaning:'運ぶ', en:'carry', category:'move',
    words:[
      {en:'transport',  pos:'v/n', jp:'輸送する・運ぶ',     analysis:'trans(向こうへ)+port', ex:'We <w>transport</w> parts from the warehouse to the factory.'},
      {en:'import',     pos:'v/n', jp:'輸入する',            analysis:'im(中へ)+port',        ex:'Japan <w>imports</w> a lot of oil from overseas.'},
      {en:'export',     pos:'v/n', jp:'輸出する',            analysis:'ex(外へ)+port',        ex:'Thailand <w>exports</w> automotive parts to many countries.'},
      {en:'portable',   pos:'adj', jp:'持ち運び可能な',      analysis:'port+able(できる)',    ex:'This is a <w>portable</w> device you can take anywhere.'},
      {en:'support',    pos:'v/n', jp:'支援する・サポート',  analysis:'sup(下から)+port',     ex:'The team leader must <w>support</w> all members.'},
      {en:'report',     pos:'v/n', jp:'報告する・レポート',  analysis:'re(戻して)+port',      ex:'Please <w>report</w> the defect to the quality team immediately.'},
      {en:'deport',     pos:'v',   jp:'強制退去させる',      analysis:'de(離れて)+port',      ex:'The government decided to <w>deport</w> illegal immigrants.'},
      {en:'portfolio',  pos:'n',   jp:'ポートフォリオ',      analysis:'port+folio(葉)',       ex:'Show your <w>portfolio</w> during the job interview.'},
    ]
  },
  {
    id:'spect', root:'spect / spec', meaning:'見る', en:'look / see', category:'see',
    words:[
      {en:'inspect',     pos:'v',   jp:'検査する・点検する', analysis:'in(中を)+spect',       ex:'The quality engineer will <w>inspect</w> each part before shipping.'},
      {en:'respect',     pos:'v/n', jp:'尊敬する・尊重',     analysis:'re(再び)+spect',       ex:'We must <w>respect</w> the safety rules at all times.'},
      {en:'prospect',    pos:'n',   jp:'見通し・将来性',     analysis:'pro(前を)+spect',      ex:'The <w>prospect</w> of promotion motivates employees.'},
      {en:'suspect',     pos:'v/n', jp:'疑う・容疑者',       analysis:'sus(下から)+spect',    ex:'The auditor began to <w>suspect</w> a process violation.'},
      {en:'retrospect',  pos:'n',   jp:'回顧・振り返り',     analysis:'retro(後ろ)+spect',    ex:'In <w>retrospect</w>, we should have started the project earlier.'},
      {en:'aspect',      pos:'n',   jp:'側面・観点',         analysis:'a(に向けて)+spect',    ex:'Safety is the most important <w>aspect</w> of this design.'},
      {en:'expect',      pos:'v',   jp:'期待する・予想する', analysis:'ex(外を)+spect',       ex:'I <w>expect</w> the delivery to arrive by Friday.'},
      {en:'spectator',   pos:'n',   jp:'観客・傍観者',       analysis:'spect+ator(人)',       ex:'The <w>spectators</w> watched the presentation carefully.'},
    ]
  },
  {
    id:'struct', root:'struct', meaning:'建てる・組み立てる', en:'build', category:'make',
    words:[
      {en:'construct',      pos:'v',   jp:'建設する・組み立てる', analysis:'con(共に)+struct',    ex:'We will <w>construct</w> a new production line next quarter.'},
      {en:'structure',      pos:'n',   jp:'構造・仕組み',         analysis:'struct+ure(名詞)',     ex:'The management <w>structure</w> needs to be simplified.'},
      {en:'instruct',       pos:'v',   jp:'指示する・教える',     analysis:'in(中に)+struct',     ex:'Please <w>instruct</w> the new staff on the procedure.'},
      {en:'obstruct',       pos:'v',   jp:'妨害する・ふさぐ',     analysis:'ob(前に)+struct',     ex:'Do not <w>obstruct</w> the emergency exit.'},
      {en:'infrastructure', pos:'n',   jp:'インフラ・基盤設備',   analysis:'infra(下に)+struct',  ex:'Investment in <w>infrastructure</w> is critical for growth.'},
      {en:'destructive',    pos:'adj', jp:'破壊的な',             analysis:'de(解体)+struct+ive', ex:'The earthquake had a <w>destructive</w> impact on the facility.'},
      {en:'reconstruction', pos:'n',   jp:'再建・復興',           analysis:'re(再び)+con+struct', ex:'The <w>reconstruction</w> of the plant took two years.'},
    ]
  },
  {
    id:'ject', root:'ject', meaning:'投げる', en:'throw', category:'move',
    words:[
      {en:'project',    pos:'v/n', jp:'計画する・プロジェクト', analysis:'pro(前へ)+ject',  ex:'This <w>project</w> will improve our production efficiency by 20%.'},
      {en:'reject',     pos:'v',   jp:'拒否する・却下する',     analysis:'re(戻す)+ject',   ex:'The QC team had to <w>reject</w> 5% of the total output.'},
      {en:'inject',     pos:'v',   jp:'注入する',               analysis:'in(中へ)+ject',   ex:'They <w>inject</w> resin under high pressure.'},
      {en:'object',     pos:'v/n', jp:'反対する・物体',         analysis:'ob(前に)+ject',   ex:'Several engineers <w>objected</w> to the new design.'},
      {en:'eject',      pos:'v',   jp:'排出する・放出する',     analysis:'e(外へ)+ject',    ex:'The machine will <w>eject</w> defective parts automatically.'},
      {en:'subject',    pos:'n/v', jp:'主題・対象・従わせる',   analysis:'sub(下に)+ject',  ex:'The new process is the <w>subject</w> of our audit.'},
      {en:'trajectory', pos:'n',   jp:'軌道・弾道',             analysis:'tra(横切る)+ject', ex:'The company\'s <w>trajectory</w> points toward global expansion.'},
    ]
  },
  {
    id:'duct', root:'duc / duct', meaning:'導く', en:'lead', category:'move',
    words:[
      {en:'conduct',   pos:'v/n', jp:'実施する・指揮する', analysis:'con(共に)+duct',  ex:'We will <w>conduct</w> a full audit next month.'},
      {en:'educate',   pos:'v',   jp:'教育する',           analysis:'e(外に)+duc+ate', ex:'Companies must <w>educate</w> employees about safety regulations.'},
      {en:'produce',   pos:'v',   jp:'生産する・産出する', analysis:'pro(前に)+duce',  ex:'This factory can <w>produce</w> 10,000 units per day.'},
      {en:'reduce',    pos:'v',   jp:'削減する・減らす',   analysis:'re(戻す)+duce',   ex:'We need to <w>reduce</w> the defect rate to below 1%.'},
      {en:'introduce', pos:'v',   jp:'導入する・紹介する', analysis:'intro(内に)+duce', ex:'They plan to <w>introduce</w> a new ERP system this year.'},
      {en:'deduce',    pos:'v',   jp:'推論する・推測する', analysis:'de(下へ)+duce',   ex:'From the data, we can <w>deduce</w> that the process is unstable.'},
      {en:'abduct',    pos:'v',   jp:'誘拐する・外転する', analysis:'ab(離れて)+duct',  ex:'The robot arm <w>abducts</w> the component for inspection.'},
    ]
  },
  {
    id:'form', root:'form', meaning:'形・形づくる', en:'shape / form', category:'make',
    words:[
      {en:'transform', pos:'v',    jp:'変革する・変換する', analysis:'trans(超えて)+form', ex:'Automation will <w>transform</w> our manufacturing process.'},
      {en:'inform',    pos:'v',    jp:'知らせる・通知する', analysis:'in(中に)+form',      ex:'Please <w>inform</w> the team about the schedule change.'},
      {en:'reform',    pos:'v/n',  jp:'改革する・改善',     analysis:'re(再び)+form',      ex:'The company began a major quality <w>reform</w> program.'},
      {en:'uniform',   pos:'adj/n',jp:'均一な・制服',       analysis:'uni(一つ)+form',     ex:'All products must have a <w>uniform</w> surface finish.'},
      {en:'conform',   pos:'v',    jp:'準拠する・従う',     analysis:'con(共に)+form',     ex:'All processes must <w>conform</w> to ISO 9001 requirements.'},
      {en:'perform',   pos:'v',    jp:'実施する・遂行する', analysis:'per(完全に)+form',   ex:'The auditor will <w>perform</w> a thorough review of all records.'},
      {en:'format',    pos:'n',    jp:'形式・フォーマット', analysis:'form+at',            ex:'The report <w>format</w> must follow the company template.'},
    ]
  },
  {
    id:'dict', root:'dict', meaning:'言う・宣言する', en:'say / declare', category:'say',
    words:[
      {en:'predict',     pos:'v',   jp:'予測する',           analysis:'pre(前に)+dict',       ex:'We can <w>predict</w> failures using statistical process control.'},
      {en:'dictate',     pos:'v',   jp:'命令する・口述する', analysis:'dict+ate',             ex:'The standard <w>dictates</w> the minimum inspection frequency.'},
      {en:'verdict',     pos:'n',   jp:'判決・評決',         analysis:'ver(真実)+dict',       ex:'The final audit <w>verdict</w> was "minor nonconformity."'},
      {en:'contradict',  pos:'v',   jp:'矛盾する・否定する', analysis:'contra(反対)+dict',    ex:'The test results <w>contradict</w> the initial assumption.'},
      {en:'benediction', pos:'n',   jp:'祝福',               analysis:'bene(善い)+dict+ion',  ex:'The ceremony ended with a <w>benediction</w> from the director.'},
      {en:'diction',     pos:'n',   jp:'発音・話し方',       analysis:'dict+ion',             ex:'Clear <w>diction</w> is essential when presenting in English.'},
    ]
  },
  {
    id:'mit', root:'mit / miss', meaning:'送る', en:'send', category:'move',
    words:[
      {en:'submit',   pos:'v',   jp:'提出する・服従する',    analysis:'sub(下へ)+mit',    ex:'Please <w>submit</w> your report by the end of the week.'},
      {en:'permit',   pos:'v/n', jp:'許可する・許可証',      analysis:'per(完全に)+mit',  ex:'You need written permission to access the restricted area.'},
      {en:'transmit', pos:'v',   jp:'送信する・伝達する',    analysis:'trans(超えて)+mit', ex:'The sensor <w>transmits</w> data to the central server.'},
      {en:'commit',   pos:'v',   jp:'コミットする・誓約する',analysis:'com(共に)+mit',    ex:'We must <w>commit</w> to continuous improvement.'},
      {en:'omit',     pos:'v',   jp:'省略する・除外する',    analysis:'o(外へ)+mit',      ex:'Do not <w>omit</w> any steps in the inspection checklist.'},
      {en:'mission',  pos:'n',   jp:'使命・任務',            analysis:'miss+ion',         ex:'Our <w>mission</w> is to deliver zero-defect products.'},
      {en:'dismiss',  pos:'v',   jp:'解雇する・却下する',    analysis:'dis(離れて)+miss',  ex:'The manager decided to <w>dismiss</w> the complaint without review.'},
    ]
  },
  {
    id:'vis', root:'vis / vid', meaning:'見る', en:'see', category:'see',
    words:[
      {en:'vision',    pos:'n',   jp:'ビジョン・視覚',     analysis:'vis+ion',          ex:'The company\'s <w>vision</w> is to become the global quality leader.'},
      {en:'visible',   pos:'adj', jp:'目に見える',         analysis:'vis+ible(できる)', ex:'All defects must be <w>visible</w> under standard lighting.'},
      {en:'revise',    pos:'v',   jp:'修正する・改訂する', analysis:'re(再び)+vis+e',   ex:'We need to <w>revise</w> the control plan after each FMEA update.'},
      {en:'supervise', pos:'v',   jp:'監督する',           analysis:'super(上)+vis+e',  ex:'The team leader must <w>supervise</w> the assembly process.'},
      {en:'evidence',  pos:'n',   jp:'証拠・エビデンス',   analysis:'e+vid+ence',       ex:'Always document <w>evidence</w> of inspection results.'},
      {en:'video',     pos:'n',   jp:'映像・動画',         analysis:'vid+eo',           ex:'Record a <w>video</w> of the procedure for training purposes.'},
      {en:'provide',   pos:'v',   jp:'提供する',           analysis:'pro(前)+vid+e',    ex:'Management must <w>provide</w> adequate resources for quality.'},
    ]
  },
  {
    id:'scrib', root:'scrib / script', meaning:'書く', en:'write', category:'say',
    words:[
      {en:'describe',   pos:'v', jp:'説明する・記述する', analysis:'de(下に)+scrib+e',    ex:'Please <w>describe</w> the nonconformity clearly in the report.'},
      {en:'prescribe',  pos:'v', jp:'規定する・処方する', analysis:'pre(前に)+scrib+e',   ex:'The procedure <w>prescribes</w> a specific inspection sequence.'},
      {en:'subscribe',  pos:'v', jp:'購読する・同意する', analysis:'sub(下に)+scrib+e',   ex:'Please <w>subscribe</w> to the quality alert notification system.'},
      {en:'manuscript', pos:'n', jp:'原稿・写本',         analysis:'manu(手)+script',     ex:'The original <w>manuscript</w> of the procedure was handwritten.'},
      {en:'script',     pos:'n', jp:'台本・スクリプト',   analysis:'script',              ex:'Follow the audit <w>script</w> when interviewing operators.'},
      {en:'inscribe',   pos:'v', jp:'刻む・記載する',     analysis:'in(中に)+scrib+e',    ex:'The serial number is <w>inscribed</w> on each component.'},
      {en:'transcript', pos:'n', jp:'議事録・成績証明書', analysis:'trans(越えて)+script', ex:'The <w>transcript</w> of the meeting was distributed to all attendees.'},
    ]
  },
  {
    id:'pos', root:'pos / pon', meaning:'置く', en:'put / place', category:'make',
    words:[
      {en:'propose',  pos:'v',   jp:'提案する',           analysis:'pro(前へ)+pos+e',   ex:'I would like to <w>propose</w> a new inspection method.'},
      {en:'compose',  pos:'v',   jp:'構成する・作曲する', analysis:'com(共に)+pos+e',   ex:'The team is <w>composed</w> of engineers from three departments.'},
      {en:'expose',   pos:'v',   jp:'露出させる・暴露する',analysis:'ex(外へ)+pos+e',   ex:'Workers should not be <w>exposed</w> to excessive noise.'},
      {en:'impose',   pos:'v',   jp:'課す・押しつける',   analysis:'im(上に)+pos+e',    ex:'The regulator may <w>impose</w> penalties for noncompliance.'},
      {en:'deposit',  pos:'v/n', jp:'預ける・堆積物',     analysis:'de(下に)+pos+it',   ex:'Coolant <w>deposits</w> can cause equipment malfunction.'},
      {en:'postpone', pos:'v',   jp:'延期する',           analysis:'post(後へ)+pon+e',  ex:'We had to <w>postpone</w> the audit due to the holiday.'},
      {en:'dispose',  pos:'v',   jp:'処分する・配置する', analysis:'dis(別々に)+pos+e', ex:'All hazardous materials must be <w>disposed</w> of properly.'},
    ]
  },
  {
    id:'tract', root:'tract', meaning:'引く', en:'pull / draw', category:'move',
    words:[
      {en:'attract',   pos:'v',    jp:'引き付ける',         analysis:'at(〜へ)+tract',    ex:'The new compensation package will <w>attract</w> top talent.'},
      {en:'contract',  pos:'n/v',  jp:'契約・収縮する',     analysis:'con(共に)+tract',   ex:'Review the <w>contract</w> carefully before signing.'},
      {en:'distract',  pos:'v',    jp:'気を散らす',         analysis:'dis(離れて)+tract', ex:'Noise on the shop floor can <w>distract</w> workers.'},
      {en:'extract',   pos:'v',    jp:'抽出する・引き出す', analysis:'ex(外へ)+tract',    ex:'Extract the core data from the production log.'},
      {en:'subtract',  pos:'v',    jp:'引き算する・差し引く',analysis:'sub(下から)+tract', ex:'Subtract the tare weight from the gross weight.'},
      {en:'abstract',  pos:'adj/n',jp:'抽象的な・要約',     analysis:'ab(離れて)+tract',  ex:'Please provide an <w>abstract</w> of your research findings.'},
      {en:'tractor',   pos:'n',    jp:'トラクター',         analysis:'tract+or(もの)',    ex:'The <w>tractor</w> is used to pull heavy loads across the site.'},
    ]
  },
  {
    id:'tend', root:'tend / tens', meaning:'伸ばす・向かう', en:'stretch / aim', category:'move',
    words:[
      {en:'extend',    pos:'v',   jp:'延長する・拡大する',    analysis:'ex(外へ)+tend',   ex:'We will <w>extend</w> the project deadline by two weeks.'},
      {en:'intend',    pos:'v',   jp:'意図する・するつもり',  analysis:'in(中へ)+tend',   ex:'We <w>intend</w> to achieve zero defects by Q4.'},
      {en:'attend',    pos:'v',   jp:'出席する・注意を払う',  analysis:'at(〜へ)+tend',   ex:'All managers must <w>attend</w> the quality review meeting.'},
      {en:'pretend',   pos:'v',   jp:'ふりをする',            analysis:'pre(前に)+tend',  ex:'Do not <w>pretend</w> to understand if the instruction is unclear.'},
      {en:'tension',   pos:'n',   jp:'張力・緊張',            analysis:'tens+ion',        ex:'Bolt <w>tension</w> must be checked after assembly.'},
      {en:'extensive', pos:'adj', jp:'広範な・大規模な',      analysis:'ex+tens+ive',     ex:'An <w>extensive</w> review of all processes is required.'},
    ]
  },
  {
    id:'gen', root:'gen', meaning:'生む・生成する', en:'produce / create', category:'make',
    words:[
      {en:'generate',  pos:'v',   jp:'生成する・発生させる', analysis:'gen+er+ate',    ex:'The new system will <w>generate</w> detailed quality reports automatically.'},
      {en:'genuine',   pos:'adj', jp:'本物の・真正な',       analysis:'gen+uine',      ex:'We use only <w>genuine</w> spare parts for maintenance.'},
      {en:'general',   pos:'adj', jp:'一般的な・全体の',     analysis:'gen+eral',      ex:'This is a <w>general</w> guideline applicable to all departments.'},
      {en:'generous',  pos:'adj', jp:'寛大な・惜しみない',   analysis:'gen+erous',     ex:'The company is <w>generous</w> with training budgets.'},
      {en:'origin',    pos:'n',   jp:'起源・原産地',         analysis:'ori+gin',       ex:'Identify the <w>origin</w> of each defect in the 8D report.'},
      {en:'gene',      pos:'n',   jp:'遺伝子',               analysis:'gen+e',         ex:'Quality culture is like a <w>gene</w> passed down through the organization.'},
    ]
  },
  {
    id:'fer', root:'fer', meaning:'運ぶ・もたらす', en:'carry / bring', category:'move',
    words:[
      {en:'transfer',  pos:'v',   jp:'転送する・移転する', analysis:'trans(越えて)+fer', ex:'Transfer the production data to the cloud server daily.'},
      {en:'refer',     pos:'v',   jp:'参照する・言及する', analysis:'re(戻す)+fer',      ex:'Please <w>refer</w> to section 4.1 of the quality manual.'},
      {en:'prefer',    pos:'v',   jp:'〜を好む',           analysis:'pre(前へ)+fer',     ex:'Engineers <w>prefer</w> digital calipers over analog ones.'},
      {en:'differ',    pos:'v',   jp:'異なる',             analysis:'dif(離れて)+fer',   ex:'The actual dimensions <w>differ</w> from the design specification.'},
      {en:'offer',     pos:'v/n', jp:'申し出る・提供する', analysis:'of(前に)+fer',      ex:'The supplier <w>offered</w> a 5% discount for bulk orders.'},
      {en:'confer',    pos:'v',   jp:'相談する・授与する', analysis:'con(共に)+fer',     ex:'The management team will <w>confer</w> before making a final decision.'},
      {en:'infer',     pos:'v',   jp:'推論する・推測する', analysis:'in(中に)+fer',      ex:'From the trend chart, we can <w>infer</w> that Cpk is declining.'},
    ]
  },
  {
    id:'press', root:'press', meaning:'押す', en:'press / push', category:'make',
    words:[
      {en:'express',  pos:'v/adj',jp:'表現する・急行の',     analysis:'ex(外へ)+press',  ex:'The operator must <w>express</w> any safety concerns immediately.'},
      {en:'impress',  pos:'v',    jp:'印象づける',           analysis:'im(中へ)+press',  ex:'The factory\'s cleanliness will <w>impress</w> the customer auditors.'},
      {en:'suppress', pos:'v',    jp:'抑制する・隠蔽する',   analysis:'sup(下へ)+press', ex:'Never <w>suppress</w> a defect report for the sake of output.'},
      {en:'compress', pos:'v',    jp:'圧縮する',             analysis:'com(共に)+press', ex:'The data is <w>compressed</w> before transmission.'},
      {en:'depress',  pos:'v',    jp:'押し下げる・落ち込む', analysis:'de(下へ)+press',  ex:'Rising costs will <w>depress</w> the profit margin significantly.'},
      {en:'pressure', pos:'n',    jp:'圧力・プレッシャー',   analysis:'press+ure',       ex:'Hydraulic <w>pressure</w> must be within the specified range.'},
    ]
  },
  {
    id:'pend', root:'pend / pens', meaning:'ぶら下がる・支払う', en:'hang / weigh', category:'hold',
    words:[
      {en:'depend',      pos:'v',   jp:'依存する',           analysis:'de(下へ)+pend',    ex:'Product quality <w>depends</w> on proper calibration of equipment.'},
      {en:'suspend',     pos:'v',   jp:'一時停止する・吊るす',analysis:'sus+pend',         ex:'Production was <w>suspended</w> after a safety incident.'},
      {en:'independent', pos:'adj', jp:'独立した',           analysis:'in+de+pend+ent',   ex:'An <w>independent</w> auditor will conduct the external audit.'},
      {en:'expense',     pos:'n',   jp:'費用・経費',         analysis:'ex(外へ)+pens+e',  ex:'Travel <w>expenses</w> must be approved before the trip.'},
      {en:'compensate',  pos:'v',   jp:'補償する',           analysis:'com+pens+ate',     ex:'The supplier agreed to <w>compensate</w> for the defective parts.'},
      {en:'pension',     pos:'n',   jp:'年金',               analysis:'pens+ion',         ex:'The company offers a generous <w>pension</w> plan.'},
    ]
  },
  {
    id:'tain', root:'tain / ten', meaning:'保つ・持つ', en:'hold / keep', category:'hold',
    words:[
      {en:'contain',   pos:'v', jp:'含む・収容する',       analysis:'con(共に)+tain',   ex:'The container must <w>contain</w> the specified quantity of parts.'},
      {en:'maintain',  pos:'v', jp:'維持する・保守する',   analysis:'main+tain',        ex:'We must <w>maintain</w> accurate production records at all times.'},
      {en:'obtain',    pos:'v', jp:'入手する・取得する',   analysis:'ob(向かって)+tain', ex:'Obtain the customer\'s written approval before changing specifications.'},
      {en:'retain',    pos:'v', jp:'保持する・保有する',   analysis:'re(戻して)+tain',  ex:'We must <w>retain</w> quality records for at least 3 years.'},
      {en:'detain',    pos:'v', jp:'拘留する・引き止める', analysis:'de(下へ)+tain',    ex:'The customs officer may <w>detain</w> the shipment for re-inspection.'},
      {en:'sustain',   pos:'v', jp:'持続する',             analysis:'sus+tain',         ex:'We need to <w>sustain</w> our continuous improvement momentum.'},
    ]
  },
  {
    id:'log', root:'log / logy', meaning:'言葉・論理・学問', en:'word / reason / study', category:'say',
    words:[
      {en:'logic',      pos:'n', jp:'論理・論法',         analysis:'log+ic',           ex:'The failure analysis must follow strict <w>logic</w> to find the root cause.'},
      {en:'dialogue',   pos:'n', jp:'対話・話し合い',     analysis:'dia(間で)+log',    ex:'Open <w>dialogue</w> between management and workers improves quality.'},
      {en:'biology',    pos:'n', jp:'生物学',             analysis:'bio(生命)+logy',   ex:'Biology helps us understand contamination risks in food production.'},
      {en:'technology', pos:'n', jp:'技術・テクノロジー', analysis:'techno+logy',      ex:'New <w>technology</w> enables real-time quality monitoring.'},
      {en:'analogy',    pos:'n', jp:'類推・アナロジー',   analysis:'ana(並んで)+logy', ex:'Use an <w>analogy</w> to explain the concept to non-technical staff.'},
      {en:'prologue',   pos:'n', jp:'序文・プロローグ',   analysis:'pro(前に)+log',    ex:'The training manual includes a brief <w>prologue</w> on quality history.'},
    ]
  },
  {
    id:'graph', root:'graph / gram', meaning:'書く・記録する', en:'write / record', category:'say',
    words:[
      {en:'graphic',    pos:'adj', jp:'グラフィックな・視覚的な', analysis:'graph+ic',       ex:'Use <w>graphic</w> charts to display quality data clearly.'},
      {en:'photograph', pos:'n',   jp:'写真',                    analysis:'photo(光)+graph', ex:'Attach a <w>photograph</w> of the defect to the NCR.'},
      {en:'paragraph',  pos:'n',   jp:'段落',                    analysis:'para(横に)+graph', ex:'The third <w>paragraph</w> describes the corrective action.'},
      {en:'diagram',    pos:'n',   jp:'図表・ダイアグラム',       analysis:'dia(完全に)+gram', ex:'Draw a fishbone <w>diagram</w> to visualize the cause-effect relationship.'},
      {en:'biography',  pos:'n',   jp:'伝記',                    analysis:'bio(生命)+graph', ex:'Read the <w>biography</w> of quality pioneer W. Edwards Deming.'},
      {en:'autograph',  pos:'n',   jp:'直筆サイン・自筆',         analysis:'auto(自)+graph', ex:'The inspector\'s <w>autograph</w> confirms the product passed inspection.'},
    ]
  },
  {
    id:'serv', root:'serv', meaning:'仕える・保つ', en:'serve / keep', category:'hold',
    words:[
      {en:'observe',  pos:'v',   jp:'観察する・遵守する', analysis:'ob(に向かって)+serv', ex:'Observe the process carefully before making any changes.'},
      {en:'conserve', pos:'v',   jp:'保存する・節約する', analysis:'con(共に)+serv',      ex:'Conserve energy by optimizing the production schedule.'},
      {en:'reserve',  pos:'v/n', jp:'予約する・備蓄',     analysis:'re(戻して)+serv',     ex:'Always <w>reserve</w> a buffer stock of critical spare parts.'},
      {en:'preserve', pos:'v',   jp:'保存する・守る',     analysis:'pre(前に)+serv',      ex:'Preserve the integrity of all quality records.'},
      {en:'deserve',  pos:'v',   jp:'〜に値する',         analysis:'de(完全に)+serv',     ex:'This team <w>deserves</w> recognition for achieving zero defects.'},
      {en:'service',  pos:'n/v', jp:'サービス・整備する', analysis:'serv+ice',            ex:'Regular <w>service</w> of equipment prevents unexpected breakdowns.'},
    ]
  },
  {
    id:'ven', root:'ven / vent', meaning:'来る', en:'come', category:'move',
    words:[
      {en:'prevent',    pos:'v', jp:'防止する・予防する', analysis:'pre(前に)+vent',     ex:'Regular maintenance helps to <w>prevent</w> equipment failure.'},
      {en:'event',      pos:'n', jp:'出来事・イベント',   analysis:'e(外へ)+vent',       ex:'A major quality <w>event</w> occurred during the night shift.'},
      {en:'invent',     pos:'v', jp:'発明する',           analysis:'in(中へ)+vent',      ex:'Toyota <w>invented</w> the kanban system for lean production.'},
      {en:'convention', pos:'n', jp:'慣例・条約・大会',   analysis:'con(共に)+vent+ion', ex:'Industry <w>conventions</w> define standard measurement practices.'},
      {en:'revenue',    pos:'n', jp:'収益・歳入',         analysis:'re(戻る)+venue',     ex:'Quality improvement drives higher <w>revenue</w> through customer loyalty.'},
      {en:'avenue',     pos:'n', jp:'手段・大通り',       analysis:'a+ven+ue',           ex:'Automation is one <w>avenue</w> to improving production quality.'},
    ]
  },
  {
    id:'cept', root:'cept / ceive', meaning:'取る・受け取る', en:'take / receive', category:'hold',
    words:[
      {en:'receive',   pos:'v',   jp:'受け取る',           analysis:'re(戻す)+ceive',     ex:'Receive and inspect all incoming materials before acceptance.'},
      {en:'accept',    pos:'v',   jp:'受け入れる',         analysis:'ac(〜へ)+cept',      ex:'We cannot <w>accept</w> parts that fall outside the tolerance.'},
      {en:'concept',   pos:'n',   jp:'概念・コンセプト',   analysis:'con(共に)+cept',     ex:'The <w>concept</w> of zero defects was introduced by Philip Crosby.'},
      {en:'perceive',  pos:'v',   jp:'知覚する・気づく',   analysis:'per(通して)+ceive',  ex:'Workers should <w>perceive</w> quality as their personal responsibility.'},
      {en:'intercept', pos:'v',   jp:'横取りする・遮断する',analysis:'inter(間で)+cept',  ex:'The poka-yoke system <w>intercepts</w> defective items before assembly.'},
      {en:'except',    pos:'prep',jp:'〜を除いて',         analysis:'ex(外へ)+cept',      ex:'All parts passed inspection, <w>except</w> for three with surface scratches.'},
    ]
  },
  {
    id:'sign', root:'sign', meaning:'印・しるし', en:'mark / sign', category:'say',
    words:[
      {en:'sign',       pos:'n/v', jp:'サイン・署名する',   analysis:'sign',          ex:'Please <w>sign</w> the inspection record to confirm completion.'},
      {en:'design',     pos:'v/n', jp:'設計する・デザイン', analysis:'de(下に)+sign',  ex:'The <w>design</w> engineer is responsible for DFM compliance.'},
      {en:'signal',     pos:'n',   jp:'信号・シグナル',     analysis:'sign+al',       ex:'A red <w>signal</w> on the andon board indicates a line stop.'},
      {en:'assign',     pos:'v',   jp:'割り当てる',         analysis:'as(〜へ)+sign',  ex:'Assign each operator a specific inspection responsibility.'},
      {en:'signature',  pos:'n',   jp:'署名・特徴',         analysis:'sign+ature',    ex:'A digital <w>signature</w> is required on all electronic quality records.'},
      {en:'significant',pos:'adj', jp:'重要な・有意な',     analysis:'sign+ific+ant', ex:'A <w>significant</w> improvement in yield rate was observed after the change.'},
    ]
  },
];

const PREFIXES = [
  {key:'re-',     meaning:'再び・戻る',      examples:['re+build → rebuild','re+view → review','re+port → report']},
  {key:'trans-',  meaning:'越えて・向こうへ', examples:['trans+port → transport','trans+form → transform','trans+fer → transfer']},
  {key:'ex-',     meaning:'外へ',            examples:['ex+port → export','ex+press → express','ex+tract → extract']},
  {key:'in-',     meaning:'中へ／否定',      examples:['in+spect → inspect','in+form → inform','in+valid → invalid']},
  {key:'sub-',    meaning:'下に',            examples:['sub+mit → submit','sub+ject → subject','sub+way → subway']},
  {key:'con-',    meaning:'共に・完全に',    examples:['con+struct → construct','con+form → conform','con+duct → conduct']},
  {key:'de-',     meaning:'下へ・取り除く',  examples:['de+form → deform','de+press → depress','de+port → deport']},
  {key:'pro-',    meaning:'前へ・代わりに',  examples:['pro+ject → project','pro+duce → produce','pro+pose → propose']},
  {key:'pre-',    meaning:'前もって',        examples:['pre+dict → predict','pre+fix → prefix','pre+vent → prevent']},
  {key:'inter-',  meaning:'間に',            examples:['inter+national','inter+cept → intercept','inter+act → interact']},
  {key:'over-',   meaning:'過度に・上に',    examples:['over+work','over+look','over+come']},
  {key:'dis-',    meaning:'離れて・否定',    examples:['dis+miss → dismiss','dis+tract → distract','dis+pose → dispose']},
  {key:'ob-',     meaning:'に向かって',      examples:['ob+struct → obstruct','ob+ject → object','ob+serve → observe']},
  {key:'per-',    meaning:'完全に・通して',  examples:['per+form → perform','per+mit → permit','per+ceive → perceive']},
  {key:'super-',  meaning:'上に・超えて',    examples:['super+vise → supervise','super+impose','super+struct']},
  {key:'un-',     meaning:'否定',            examples:['un+known','un+able','un+fair']},
  {key:'ab-',     meaning:'離れて・から',    examples:['ab+duct → abduct','ab+stract → abstract','ab+sent']},
  {key:'retro-',  meaning:'後ろへ・過去へ',  examples:['retro+spect → retrospect','retro+grade','retro+fit']},
  {key:'intro-',  meaning:'内側へ',          examples:['intro+duce → introduce','intro+spect','intro+vert']},
  {key:'contra-', meaning:'反対に',          examples:['contra+dict → contradict','contra+st','contra+band']},
];

const SUFFIXES = [
  {key:'-ion/-tion', meaning:'名詞：行為・状態',         examples:['inspect → inspec+tion','produce → produc+tion','act → ac+tion']},
  {key:'-er/-or',    meaning:'名詞：〜する人・もの',     examples:['inspect → inspect+or','manage → manag+er','tract → tract+or']},
  {key:'-able/-ible',meaning:'形容詞：〜できる',         examples:['port → port+able','flex → flex+ible','access → access+ible']},
  {key:'-ive',       meaning:'形容詞：〜の性質を持つ',   examples:['act → act+ive','produce → product+ive','progress → progress+ive']},
  {key:'-ment',      meaning:'名詞：行為・結果',         examples:['manage → manage+ment','develop → develop+ment','improve → improve+ment']},
  {key:'-ness',      meaning:'名詞：状態・性質',         examples:['aware → aware+ness','effective → effective+ness','ready → readi+ness']},
  {key:'-ize/-ise',  meaning:'動詞：〜化する',           examples:['standard → standard+ize','automate → automat+ize','real → real+ize']},
  {key:'-ful',       meaning:'形容詞：〜に満ちた',       examples:['care → care+ful','power → power+ful','skill → skill+ful']},
  {key:'-less',      meaning:'形容詞：〜のない',         examples:['care → care+less','wire → wire+less','count → count+less']},
  {key:'-ology',     meaning:'名詞：〜学',               examples:['bio → bi+ology','tech → techn+ology','psych → psych+ology']},
  {key:'-al',        meaning:'形容詞：〜に関する',       examples:['structure → structur+al','form → form+al','function → function+al']},
  {key:'-ance/-ence',meaning:'名詞：状態・質',           examples:['perform → perform+ance','depend → depend+ence','prefer → prefer+ence']},
  {key:'-ure',       meaning:'名詞：行為・状態',         examples:['press → press+ure','struct → struct+ure','fail → fail+ure']},
  {key:'-ant/-ent',  meaning:'形容詞・名詞：〜する人',   examples:['depend → depend+ent','sign → signific+ant','differ → differ+ent']},
  {key:'-ity',       meaning:'名詞：性質・状態',         examples:['credible → credibil+ity','quality → qual+ity','uniform → uniform+ity']},
];

const POS_TABLE = [
  {root:'act',    v:'act',       n:'action',       adj:'active',       adv:'actively'},
  {root:'form',   v:'form',      n:'formation',    adj:'formal',       adv:'formally'},
  {root:'spect',  v:'inspect',   n:'inspection',   adj:'spectacular',  adv:'—'},
  {root:'struct', v:'construct', n:'construction', adj:'structural',   adv:'structurally'},
  {root:'port',   v:'transport', n:'transportation',adj:'portable',    adv:'—'},
  {root:'press',  v:'express',   n:'expression',   adj:'expressive',   adv:'expressively'},
  {root:'duct',   v:'produce',   n:'production',   adj:'productive',   adv:'productively'},
  {root:'vis',    v:'revise',    n:'vision',       adj:'visible',      adv:'visibly'},
];
