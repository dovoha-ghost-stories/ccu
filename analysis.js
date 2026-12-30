// 故事解析：五條紅線與分析文字。ids 順序就是地圖上紅線連接的順序
window.THREADS=[
{id:'dorm',t:'同一位學姊，解釋了整棟宿舍',ids:['study','wardrobe','arch','ebuilding'],d:'E 棟為什麼是男宿、衣櫃為什麼有隔板、自習室為什麼不能去、拱門為什麼可怕，答案都指向「有位學姊在這裡過世」。一個故事，替四件日常小事給了理由。'},
{id:'water',t:'水邊沒有名字的女生',ids:['really','bridge','lady'],d:'白衣學姊、接話的女聲、會讓人分手的橋，擠在同一座湖邊。把戀愛、女性和水綁在一起，是許多大學共用的公式。'},
{id:'camp',t:'夜教種出來的故事',ids:['science','extra','mist','altar'],d:'多出來的一關、白光與黑霧、理學院地下樓層，都發生在營隊夜遊途中。清晨的靈堂更直接，校方說就是學生沒收走的道具。'},
{id:'field',t:'離開校門以後的黑路',ids:['cloth','pineapple','touch'],d:'鳳梨頭、紅布樹、陰廟、墓地，主角從學姊換成了田、樹和墳。校園故事講人際，校外故事講土地。其中三則位置未確認，沒有連上線。'},
{id:'control',t:'給控制不了的事一條規則',ids:['bridge','gate21','innov'],d:'分手橋管感情，二一門管成績，乖乖管機器。三件事都很難掌握，於是有了「不要走」「繞過去」「放一包」這種做得到的規則。'}];
window.WHY=(T,S)=>{const a=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`,b=(n,v,m)=>`<div class="hb"><span>${n}</span><u style="width:${v/m*100}%"></u><b>${v} 則</b></div>`;
return `<h2>這些鬼，其實都在講學生自己</h2>
<p class="lead">把 27 則怪談、8 組訪談和前人研究放在一起看，中正的鬼故事不是隨機出現的。它們集中在學生晚上會待、卻不完全屬於自己的地方，講的是離家、戀愛、課業，還有對這片土地的陌生。</p>
<p class="where">以下標「推論」的是這一頁的解讀，其他附有文獻編號。</p>

<h3 class="ch">五條紅線：故事之間的關聯</h3>
<p>點一條，地圖上會用紅線把相關的怪談連起來。再點一次取消。</p>
${T.map(t=>`<button class="thr" data-t="${t.id}" aria-pressed="false"><b>${t.t}</b><span>${t.d}</span><em>${t.ids.map(i=>S.find(s=>s.id==i).t).join('、')}</em></button>`).join('')}
<p>還有兩個共通點。第一，有提到性別的鬼全是女性，共七則，沒有一則明確是男鬼。第二，幾乎沒有人說得出「她是誰、哪一年」，只有「聽說有位學姊」。</p>

<h3 class="ch">空間：鬼住在哪裡</h3>
${b('湖與宿舍',11,11)}${b('教學行政區',5,11)}${b('後山',4,11)}${b('東側與校外',3,11)}
<p class="where">地圖上 23 則的分布，另有 4 則位置未確認。</p>
<p>近半數擠在西南角的寧靜湖到大學部宿舍，這一帶只占校地約一成。校園正中央的圖書館、大草皮和鳳凰大道，我們反而一則都沒收到。PTT 校友也說過，文學院、管理學院「比較少故事」。</p>
<dl class="fact">
<dt>人造的湖</dt><dd>寧靜湖原本是一條深溝，建校時才闢成湖<sup>[1][2]</sup>。所以湖邊學姊不可能是古老傳說，只能是大學有了之後才長出來的。</dd>
<dt>邊界上的宿舍</dt><dd>規劃時刻意把宿舍放在校園與社區的交界<sup>[1]</sup>。這裡既是家又不是家，正是民俗學說的「過渡空間」。Tucker 也指出宿舍、地下室、電梯和閣樓常成為鬼故事的焦點<sup>[3]</sup>。中正的故事同樣落在頂樓自習室、地下室和拱門。</dd>
<dt>後山</dt><dd>山林不是日常活動的地方，容易引發對未知的恐懼；華人文化又把山與水看成「聚陰」之處。清大的後山和相思湖也有同樣的組合<sup>[4]</sup>。</dd>
<dt>鳳梨田</dt><dd>回頭的鳳梨頭是中正最有地方特色的一則。臺灣各校都有湖邊學姊，卻很少有學校四周都是鳳梨。</dd></dl>
<p class="note">推論：鬼故事像一張「安全感地圖」。白天人多、路燈亮、用途清楚的地方沒有鬼；晚上要獨自經過、管不到也看不清的地方才有。</p>

<h3 class="ch">查證：學校真的蓋在墓地上嗎</h3>
<p>好幾篇媒體報導都這樣開場。但查到的地方史料說的是另一件事：這裡以前是台糖和五穀王廟的<strong>甘蔗田</strong>，建校土地大多由廟方提供<sup>[5][6]</sup>。我們還沒有找到校內曾是墓地的紀錄。</p>
<p>不過校外確實有公墓，網友也整理過正大路一帶的墓地路線<sup>[7]</sup>。推論是，通學路上看到的墳墓，被搬進了校園的故事裡。</p>
<p>鳳梨也不是自古就有。三興村的鳳梨產業大約 1990 年才開始發展<sup>[6]</sup>，跟中正建校幾乎同時。鳳梨頭的故事，年紀不會比學校大。</p>
<p><strong>這代表什麼？</strong>中正在 1989 年才創校，四周又是學生不熟悉的農村。「以前是墓地」替一所年輕的學校補上了古老的過去，卻也蓋掉了真正的歷史：甘蔗、糖廠和捐地的廟。</p>

<h3 class="ch">查證：E 棟到底發生過什麼</h3>
<p>E 棟是故事最密集的地方，我們另外做了一次匿名訪談來核對。</p>
<dl class="fact">
<dt>男女宿對調</dt><dd>受訪者說有這件事，但和風水無關，是學校以前調整過宿舍分配，原因和範圍都不清楚。其他線索見下一段。</dd>
<dt>水泥房</dt><dd>六樓和七樓的說法都有。受訪者表示房間和事件都是虛構的。</dd>
<dt>衣櫃隔板</dt><dd>傳說中的事件是虛構的。隔板確實存在，真正的原因沒有查到。</dd>
<dt>另一個版本</dt><dd>與一件真實事件有關，但結局被傳錯了，當事人並沒有過世。基於保護當事人，細節不公開。</dd></dl>
<p class="note">推論：輪調沒有人解釋，隔板也沒有人解釋，於是學生替它們補上原因。補的時候，又常常補上最嚴重的那一種。這只是一次訪談的說法，還需要校方資料佐證。</p>

<h3 class="ch">查證：男宿和女宿對調過嗎</h3>
<p>八組訪談有五組講到「女宿換男宿」。我們再去找學校公告、校史和舊文章，結論是：<b>整批調換很可能真的發生過，但 E 棟可能本來就是男宿。</b>目前還缺學校的文件。</p>
<dl class="fact">
<dt>關鍵線索</dt><dd>2010 年 9 月 2 日，PTT 上一位網友回憶，當年 A、B 棟是女宿，C、D、E 棟是男宿<sup>[28]</sup>。同一晚另一位網友也說，A、B 棟在 2000 年時還是女宿，「近年」才改成 C、D 棟<sup>[26]</sup>。兩個人的記憶對得上，也都不是在講鬼故事。</dd>
<dt>E 棟呢</dt><dd>照這個說法，換的是 A、B 棟和 C、D 棟，E 棟本來就是男宿。推論：宿舍真的換過，只是後來的人把「換過」記到了 E 棟頭上。不過這是網友的回憶，還不能完全排除 E 棟在其他時期換過。</dd>
<dt>早就在傳</dt><dd>2015 年，PTT 上一位住 E 棟的學生寫到，宿營時學長說 E 棟以前是女宿，他還特別註明「真的」<sup>[17]</sup>。這和上面的回憶相反，而且是聽來的。</dd>
<dt>有過調整</dt><dd>一則公民新聞的摘要提到，B 棟的女宿在 100 學年度從兩層增加到四層<sup>[18]</sup>，和現在 1 到 4 樓是女宿的配置相符<sup>[19]</sup>。可見男女樓層會變動，不過這是 B 棟，不是 E 棟。</dd>
<dt>匿名訪談</dt><dd>受訪者說學校以前調整過宿舍分配，和風水無關，但不知道為什麼調整。</dd>
<dt>沒有找到</dt><dd>在我們查得到的學校公告和網頁裡，沒有看到 E 棟換過性別的紀錄。</dd>
<dt>時間</dt><dd>2012 年的網友文章寫 A、E 棟是男宿，C、D 棟是女宿<sup>[20]</sup>，和現在一樣。推論：如果真的對調過，大約在 2000 到 2010 年之間。</dd>
<dt>創校初期</dt><dd>學校 1989 年成立時，先借用嘉義師院民雄校區<sup>[21]</sup>。小組整理的校史資料提到，當時研究生男女同住一棟、分住不同樓層<sup>[22]</sup>。這件事和 E 棟無關，不能當成對調的證據。</dd></dl>

<h3 class="ch">查證：男宿門上為什麼有「男賓止步」</h3>
<p>E 棟是男宿，有些房門上卻留著「男賓止步」和「女生宿舍」的小牌子。小組推測，可能是學校把男宿借給外面的隊伍，女生住進來時貼的。查證後，<b>前半段有線索，後半段還沒有。</b></p>
<dl class="fact">
<dt>說得通</dt><dd>學校規定，校內外的社團和學術團體可以在寒暑假借住學生宿舍，外校人士也有收費標準<sup>[23]</sup>。2018 年就有開放營隊住宿的公告<sup>[24]</sup>。Dcard 上也有人留言說，以前 E 棟 1 到 4 樓寒假要清空，讓給寒宿生、營隊或校隊住<sup>[27]</sup>。</dd>
<dt>說不通</dt><dd>我們找到的公告，每次主要開放的都是一棟男宿加一棟女宿：2018 年營隊是 A、D 棟<sup>[24]</sup>，2013 和 2020 年的暑假住宿是 C、E 棟<sup>[25]</sup>。推論：女生會安排在女宿，不太需要住進男宿。</dd>
<dt>沒有找到</dt><dd>借住 E 棟的隊伍裡有沒有女生，查不到；也沒有人說明過這些牌子的來歷。</dd>
<dt>其他可能</dt><dd>如果 E 棟以前是女宿，也可能是那時留下的，但上一段的線索不支持這一點。也可能只是有人貼好玩。這些牌子和對調的說法都還沒有證實，不能拿來互相證明。</dd></dl>
<p class="note">如果你住過 E 棟、知道這些牌子是誰貼的，或記得哪一年換過宿舍，那會是目前最缺的線索。</p>

<h3 class="ch">心理與校園文化：在怕什麼</h3>
<dl class="fact">
<dt>離家</dt><dd>大學生正處在青少年和成人之間。Tucker 認為鬼故事是進入大學生活的一種儀式，讓新生一邊適應課業和宿舍，一邊試探什麼是真的<sup>[3][8]</sup>。也有書評提醒，不宜把部落的成年禮理論整套搬來解釋大學生<sup>[9]</sup>。</dd>
<dt>戀愛</dt><dd>謝宜安發現，各校的湖邊女鬼大多為情所困，因為社會習慣把女性殉情看成淒美，換成男性就難以想像<sup>[10]</sup>。我們收到的中正版本卻<strong>沒有</strong>殉情情節，戀愛焦慮改由分手橋負責。推論是，悲戀的價值觀淡了，只留下白衣的形象。</dd>
<dt>性別</dt><dd>「用男生的陽氣鎮女生的陰氣」把宿舍分配講成陰陽問題。受訪學生一邊轉述，一邊自己補上「沒有性別歧視的意思」，可見他們也察覺到這個說法有問題。</dd>
<dt>課業</dt><dd>二一門把「會不會被當」變成「有沒有走過那道門」。S02 組也說，鬼故事的背後「比較多還是情感跟課業」。</dd>
<dt>制度</dt><dd>衣櫃隔板、警戒廣播、男女宿怎麼分配，都是學生看得到、卻很少聽到說明的安排。推論是，沒有解釋的地方，鬼故事就會來補。</dd>
<dt>用詞</dt><dd>有學生用升學術語「落點分析」代稱有人輕生，是一種黑色幽默。推論是，玩笑讓人談得起不敢直說的事，但也讓故事離真實的人更遠。</dd></dl>
<p class="note">如果你或身邊的人最近很難受，可以撥安心專線 1925，24 小時都有人接聽。</p>

<h3 class="ch">為什麼會一直傳下去</h3>
<dl class="fact">
<dt>需要</dt><dd>謝宜安的結論是，學校很陰，是因為學生在講。只要學生需要，鬼故事就會誕生<sup>[11]</sup>。</dd>
<dt>傳承</dt><dd>高年級在迎新時拿鬼故事嚇新生，在香港的大學也很常見<sup>[12]</sup>。S03 講得更白：「我們也是會一代一代傳下去」。會講學校的鬼，代表你已經是自己人。</dd>
<dt>歸屬</dt><dd>Bronner 認為，把一隻「住校的鬼」介紹給新生，能讓陌生的校園變得有人味<sup>[8]</sup>。山東大學的研究也把校園傳說視為學校認同的一部分<sup>[13]</sup>。</dd>
<dt>冒險</dt><dd>結伴去傳說地點探險，民俗學稱為「傳說之旅」，Ellis 把它看成年輕人的反叛儀式<sup>[14]</sup>。S08 說這讓他「跨年的時候多一個事情可以做」。</dd>
<dt>情緒</dt><dd>實驗發現，越噁心的都市傳說，人越願意轉述<sup>[15]</sup>；情緒越強烈的版本，也記得越準<sup>[16]</sup>。</dd>
<dt>沒講完</dt><dd>潘啟聰指出，鬼故事常停在沒有解決的地方，因此更難忘，恐懼也會帶回日常生活<sup>[12]</sup>。就像 S04 的學生，聽過之後真的就不去自習室了。</dd>
<dt>看得見</dt><dd>推論：隔板、橋、拱門天天都在，每經過一次就想起一次。故事有了實物當證據，就不需要證人。</dd></dl>
<p>傳播方式也在變。過去靠夜教和學長姐，現在 S04 說新生「自己查就知道了」。推論是，Dcard 讓故事更容易找到，也可能讓說法越來越像。8 組裡有 2 組完全沒聽過，也提醒我們，這些故事並不是人人都知道。</p>

<h3 class="ch">這份分析的限制</h3>
<p>訪談只有 8 組，不能代表全校。網路故事偏向「夠恐怖才有人發文」。多數標記是約略位置，所以只比較區域，不計算精確距離。沒有找到墓地紀錄，也不等於一定沒有，還需要查地籍或訪問耆老。</p>

<h3 class="ch">參考資料</h3>
<ol class="ref">
<li>${a('https://www.cylee.com/project/National-Chung-Cheng-University','李祖原聯合建築師事務所：國立中正大學')}</li>
<li>${a('https://www.tbocc.gov.tw/SightLib/Sight_Detail.aspx?id=4c9b5615-25d4-e411-a5d3-e4115b13f301&page=1&SearchPagSize_Data=10&SearchDisplay=close&SelectData_KeyWord=all&SelectData_Place=9135bc3a-2ad1-e411-a5d3-e4115b13f301&SelectData_SightClass=all&lang=tw','嘉義縣文化觀光局：國立中正大學')}</li>
<li>Elizabeth Tucker，${a('https://www.upress.state.ms.us/Books/H/Haunted-Halls','Haunted Halls: Ghostlore of American College Campuses')}，2007</li>
<li>${a('https://nthulemonnews.com/https-nthulemonnews-com-p-d1e85539-a06e-48fb-ac14-865ac1f93f12/','清大校園鬼故事（上）：地貌、空間、歷史堆疊的恐懼')}，文中引用段義孚等人</li>
<li>${a('https://dovoha.ccu.edu.tw/p/405-1159-36011,c209.php?Lang=zh-tw','重構大學路：中正大學原來是「甘蔗田」大學')}；${a('https://news.ltn.com.tw/news/local/paper/1279368','自由時報：校地前身是蔗田')}</li>
<li>管中祥，${a('https://dovoha.ccu.edu.tw/var/file/159/1159/img/444/683489786.pdf','與村民共舞：中正大學「急行軍講東講西」節目的在地實踐')}</li>
<li>${a('https://www.dcard.tw/f/ccu/p/258696004','Dcard 中正板：中正大學週邊路線')}（網友整理，非學術資料）</li>
<li>${a('https://brombonesbooks.com/2020/02/02/a-book-report-on-elizabeth-tuckers-haunted-halls-ghostlore-of-american-college-campuses/','Haunted Halls 讀書報告')}；Bronner 的觀點見 Piled Higher and Deeper，1995，轉引自 Tucker</li>
<li>Matthew Cheeseman，${a('https://scholarworks.iu.edu/journals/index.php/jfrr/article/view/39746','Haunted Halls 書評')}，Journal of Folklore Research Reviews</li>
<li>謝宜安，${a('https://www.thenewslens.com/article/200387','為什麼故事中的女鬼總是因情自盡？')}，關鍵評論網書摘</li>
<li>謝宜安，${a('https://www.kingstone.com.tw/basic/freeread/2015400111162/','《必修！臺灣校園鬼故事考》')}，蓋亞，2024</li>
<li>潘啟聰，${a('https://c.nknu.edu.tw/aca/UploadFile/userfiles/files/nknupaper/excerpt/46/B05.pdf','恐懼蔓延：香港鬼故事的格式塔心理學分析')}，高雄師大學報 46，2019</li>
<li>${a('https://cnki.huanghuai.edu.cn/KCMS/detail/detail.aspx?dbcode=CJFR&dbname=&filename=MSYA201606014','校園「驚魂」：以山東大學校園傳說為例')}，2016（僅讀摘要）</li>
<li>Bill Ellis，Legend-Tripping in Ohio，見 ${a('https://www.jstor.org/stable/j.ctv1vbd1wh','Legend Tripping: A Contemporary Legend Casebook')}</li>
<li>Heath、Bell、Sternberg，${a('https://bec.ucla.edu/wp-content/uploads/sites/108/archive/papers/Heath_Emotional_Selection.pdf','Emotional Selection in Memes: The Case of Urban Legends')}，2001</li>
<li>Stubbersfield、Tehrani、Flynn，${a('https://pure.qub.ac.uk/en/publications/chicken-tumours-and-a-fishy-revenge-evidence-for-emotional-conten/','Chicken Tumours and a Fishy Revenge')}，2017</li>
<li>PTT 飄版，${a('https://www.ptt.cc/bbs/marvel/M.1443014709.A.B9A.html','鳳梨大學宿舍驚魂（一）')}，2015（網友經驗文）</li>
<li>PeoPo 公民新聞〈國立中正大學大學部B棟男生宿舍電梯事件〉，${a('https://university.reviewiki.com/keywords/%E4%B8%AD%E6%AD%A3%E5%A4%A7%E5%AD%B8%E5%AE%BF%E8%88%8Db%E6%A3%9F','彙整網站轉載的摘要')}（原文未能開啟）</li>
<li>${a('https://tun.1111.com.tw/qa/263120/','TUN 大學網：中正大學新生攻略宿舍篇')}</li>
<li>${a('http://b.bbi.com.tw/Gossiping/1GFF7sQR.html','PTT 八卦板：有哪間大學宿舍最優的八卦嗎')}，2012（轉載，網友文章）</li>
<li>${a('https://secretar.ccu.edu.tw/p/426-1003-23.php?Lang=zh-tw','中正大學秘書室：校務資訊公開專區')}，學校沿革</li>
<li>${a('https://history.ccu.edu.tw/var/file/47/1047/img/1050/history_CCU.pdf','中正大學校史館：校史專書')}（樓層配置依小組整理的資料，原檔這次未能開啟核對）</li>
<li>${a('https://studentlife.ccu.edu.tw/var/file/34/1034/img/1121/303818696.pdf','中正大學：寒暑假學生宿舍管理要點')}，第四、五點</li>
<li>${a('https://studaffbh.ccu.edu.tw/files/15-1002-11101,c187-1.php?Lang=zh-tw','中正大學：107 年學士班宿舍暑假營隊申請住宿公告')}</li>
<li>中正大學暑假住宿公告：${a('https://www.ccu.edu.tw/new_content_demo.php?type=bulletin&id=19987','2013 年')}、${a('https://studaffbh.ccu.edu.tw/files/15-1002-14815,c188-1.php?Lang=zh-tw','2020 年')}</li>
<li>PTT 中正板精華區，${a('https://www.ptt.cc/man/CCU_talk/D8A5/D827/D884/M.1283447016.A.726.html','Re: 有沒有中正大學宿舍的八卦？')}，2010（推文，依搜尋結果摘錄）</li>
<li>Dcard 中正板，${a('https://www.dcard.tw/f/ccu/p/260453723','學士班寒宿政策')}（留言，依搜尋結果摘錄）</li>
<li>PTT 中正板精華區，〈Re: [問卦] 有沒有中正大學宿舍的八卦?〉，2010 年 9 月 2 日 23:57（依小組截圖核對）</li>
</ol>`};
