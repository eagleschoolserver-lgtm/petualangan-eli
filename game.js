(()=>{'use strict';
const $=id=>document.getElementById(id), canvas=$('world'),ctx=canvas.getContext('2d');
const missions=[
{title:'Menolong Sesama',loc:'Rumah Nenek Sarah',npc:'Nenek Sarah',x:72,y:367,verse:'Lukas 10:25–37',value:'Empati, kasih, kepedulian',dialog:['Aduh, barang belanjaan Nenek Sarah jatuh. Bisakah kamu membantu?','Terima kasih, Eli. Kebaikan kecil seperti ini sangat berarti.'],q:'Nenek Sarah membutuhkan pertolongan. Apa yang sebaiknya Eli lakukan?',opts:['A. Berpura-pura tidak melihat karena sedang terburu-buru.','B. Membantu mengangkat barang dan memastikan Nenek Sarah sampai dengan aman.','C. Menertawakan Nenek Sarah karena kurang berhati-hati.'],correct:1,feedback:['Cobalah peka terhadap kebutuhan orang di sekitar kita.','Hebat! Kamu menunjukkan kasih melalui tindakan nyata.','Tindakan tersebut tidak mencerminkan kasih dan penghormatan kepada sesama.'],msg:'Kasih kepada sesama diwujudkan dengan kesediaan untuk menolong.'},
{title:'Menjaga Lingkungan Bersama',loc:'Taman Desa',npc:'Raka',x:800,y:218,verse:'Matius 5:16',value:'Tanggung jawab, gotong royong, kepedulian lingkungan',dialog:['Taman ini kotor sekali. Sepertinya tidak ada yang peduli.','Kalau kita semua hanya mengeluh, taman ini tidak akan menjadi bersih.','Benar juga. Apa yang bisa kita lakukan?'],q:'Pilih tindakan yang paling bertanggung jawab.',opts:['A. Membuang sampah ke selokan agar tidak terlihat.','B. Membersihkan taman bersama dan mengajak warga menjaga kebersihan.','C. Menunggu petugas kebersihan tanpa melakukan apa pun.'],correct:1,feedback:['Sampah yang dibuang sembarangan dapat merusak lingkungan.','Luar biasa! Tanggung jawab sosial dimulai dari tindakan nyata.','Kita dapat mengambil bagian sesuai kemampuan, bukan hanya menunggu orang lain.'],msg:'Menjaga lingkungan adalah tanggung jawab bersama.'},
{title:'Berani Berlaku Jujur',loc:'Balai Warga',npc:'Pak Arman',x:242,y:365,verse:'Filipi 2:4–5',value:'Jujur, adil, integritas',dialog:['Aduh, dompet saya hilang. Di dalamnya ada uang dan kartu penting.','Saya baru saja menemukan dompet di dekat kios. Apakah ini milik Bapak?','Benar! Terima kasih sudah mengembalikannya.'],q:'Apa yang seharusnya dilakukan Eli ketika menemukan dompet?',opts:['A. Mengambil uangnya karena tidak ada yang melihat.','B. Menyimpan dompet tersebut dan tidak memberi tahu siapa pun.','C. Mengembalikan dompet kepada pemiliknya atau menyerahkannya kepada pihak yang dapat membantu menemukan pemilik.'],correct:2,feedback:['Kejujuran tetap penting meskipun tidak ada orang yang melihat.','Barang yang bukan milik kita harus dijaga dan dikembalikan.','Tepat! Kamu menunjukkan integritas dan menghormati hak orang lain.'],msg:'Orang yang meneladani Kristus berani melakukan hal yang benar.'},
{title:'Melayani Tanpa Memilih',loc:'Posko Warga',npc:'Kak Dina',x:795,y:380,verse:'Yohanes 13:14–15',value:'Rendah hati, pelayanan, kerja sama, menghargai sesama',dialog:['Eli, kami sedang mengumpulkan bantuan untuk keluarga yang membutuhkan.','Kita membutuhkan orang untuk memilah barang, mengemas bantuan, dan membagikannya dengan adil.'],q:'Pilih sikap yang menunjukkan pelayanan seperti Yesus.',opts:['A. Hanya membantu orang yang dikenal atau disukai.','B. Membantu sesuai kemampuan dan memperlakukan setiap orang dengan hormat.','C. Meminta pujian sebelum bersedia membantu.'],correct:1,feedback:['Kasih tidak seharusnya dibatasi hanya kepada orang yang kita sukai.','Bagus! Pelayanan dilakukan dengan tulus dan menghargai setiap orang.','Pelayanan bukan untuk mencari pujian, melainkan untuk menjadi berkat.'],msg:'Melayani berarti bersedia melakukan kebaikan dengan tulus.'},
{title:'Membangun Kerukunan',loc:'Depan Rumah Bawah',npc:'Maya & Beni',x:479,y:379,verse:'Matius 5:9',value:'Toleransi, menghargai perbedaan, komunikasi, perdamaian',dialog:['Mereka selalu ingin menang sendiri. Saya tidak mau bekerja sama dengan mereka!','Kalau kita terus bertengkar, kegiatan desa tidak akan selesai.','Bagaimana kalau kita mendengarkan pendapat masing-masing dan mencari jalan keluar bersama?'],q:'Apa tindakan yang paling tepat?',opts:['A. Ikut memprovokasi agar pertengkaran semakin besar.','B. Memihak teman sendiri tanpa mendengarkan pihak lain.','C. Mengajak semua pihak berdialog, saling menghargai, dan bermusyawarah.'],correct:2,feedback:['Memperbesar konflik bukan jalan untuk menyelesaikan masalah.','Keadilan membutuhkan kesediaan untuk mendengarkan semua pihak.','Hebat! Kamu mengambil langkah untuk membangun perdamaian.'],msg:'Menjadi pembawa damai berarti menghadirkan kasih dan menghargai sesama.'}
];
const npcs=[{name:'Pak Dedie',x:479,y:205,emoji:'👨🏻‍🏫',kind:'mentor'},...missions.map((m,i)=>({name:m.npc,x:m.x,y:m.y,emoji:['👵🏻','🧑🏻','👨🏻','👩🏻','🧑🏻'][i],mi:i}))];
let state={done:[],score:0,life:3,reflected:false,music:true,sfx:true,px:477,py:510,dialogPage:0,activeNpc:null,activity:null,prologDone:false};
let keys={},last=0,typingTimer=null,typed=false,prologDone=false,joyX=0,joyY=0,joyPointer=null;
const mapArt=new Image();mapArt.src='assets/images/desa-damai.png';
// Walkable map generated from the user's annotated map.
// Green = roads, yellow = NPC standing points, blue = Eli spawn; red = blocked.
// Stored as row spans so collision works synchronously and offline from file://.
const WALK_ROWS_DATA = '352-547,553-854;352-547,553-854;353-856;354-857;354-857;354-868;354-868;355-358,365-866;355-357,366-866;369-386,397-866;398-553,637-638,648-708,720-722,729-868;399-445,454-539,653-697,707-707,735-868;399-443,454-531,658-695,707-707,735-869;399-439,454-528,661-688,692-692,735-872,888-894;399-435,453-525,672-683,735-768,785-872,886-894;399-431,450-523,791-876,884-895;399-429,450-521,792-877,884-897;400-423,450-520,796-880,884-902;400-418,450-515,815-901;400-413,450-513,817-879,883-899;400-409,450-512,823-879,883-899;400-403,450-510,828-879,888-898;450-504,834-879,888-898;450-504,836-880,890-894;450-504,836-880,892-892;449-504,840-880;449-504,843-881;449-504,845-881;449-504,847-882,924-924;449-504,849-883,923-924;449-503,851-883,901-903,923-924;449-502,853-884,899-904,919-924;449-502,854-884,899-905,916-924;449-501,856-884,896-906,915-923;449-501,857-885,894-907,915-922;449-501,858-885,893-907,915-922;450-500,859-886,892-911,915-922;455-500,863-887,892-916,920-921;456-500,865-888,892-914;456-500,867-914;456-500,869-914;456-499,870-913;455-499,872-910;455-499,872-910;454-499,873-910;454-499,874-910;454-499,876-910;454-499,877-910;454-499,877-910;454-499,878-910;453-499,880-911;453-499,880-911;453-499,881-911;453-499,881-911;452-499,882-911;452-500,882-911;452-500,884-912;452-501,884-912;452-501,885-912;452-502,885-912;452-502,885-912;452-504,886-912;454-504,887-912;454-504,888-912;454-504,889-912;454-503,889-913;451-503,890-913;451-503,892-913;451-504,892-913;451-504,893-914;451-504,893-914;451-505,893-914;451-505,894-914;451-506,894-914;451-506,894-914;451-506,895-914;451-506,896-914;451-507,896-914;451-507,897-914;452-507,897-915;452-507,898-915;452-507,899-916;452-507,900-917;457-507,900-918;458-508,901-919;458-508,901-920;458-508,901-920;458-508,902-921;458-508,903-923;458-508,903-923;457-508,903-924;456-508,903-924;456-509,904-925;455-508,904-930,934-939;455-508,904-939;454-508,904-939;454-508,905-939;453-507,905-933,938-939;453-507,905-933,938-939;454-507,905-933,938-939;454-507,905-933;454-506,905-933;298-298,454-506,905-934;293-309,455-506,905-934;294-311,455-505,905-934;294-312,455-505,905-935;294-312,453-505,904-936;293-313,452-505,904-936;293-314,318-321,451-505,904-937,942-945;293-322,449-505,904-937,942-947;292-322,445-505,903-938,942-948;292-322,443-480,485-505,903-949;293-322,443-480,485-507,902-956;293-322,441-479,485-508,901-956;293-323,441-477,483-509,900-956;294-326,440-477,483-512,516-516,900-956;294-327,439-477,483-524,899-946,951-959;294-327,438-477,483-527,899-946,951-951,955-959;295-328,437-477,483-530,898-946,955-959;296-328,435-531,898-946,955-959;296-329,432-482,486-533,561-563,899-948,954-959;296-329,429-482,486-534,561-566,900-949,953-959;294-331,423-472,480-480,486-536,558-567,900-959;294-295,299-331,385-400,409-469,480-480,486-536,555-567,901-959;295-295,300-331,385-467,480-480,487-488,494-539,549-568,901-956;295-295,300-333,385-466,480-481,487-488,495-540,548-569,901-956;295-295,300-333,384-462,487-488,495-569,901-956;296-334,383-462,487-489,496-570,902-956;296-335,382-462,487-489,496-572,902-957;296-335,382-459,487-489,496-573,902-959;297-336,382-458,463-464,470-472,481-481,487-490,495-573,901-959;298-336,382-455,464-493,498-573,901-959;303-336,382-455,464-477,481-481,485-493,499-574,901-959;303-337,382-455,464-477,481-481,485-486,490-493,499-574,901-959;303-335,382-455,466-470,474-477,500-574,901-959;298-335,339-341,382-455,466-466,474-477,501-574,894-894,903-959;298-335,339-342,382-455,466-466,474-476,501-574,683-695,893-895,903-959;298-343,382-459,463-466,474-475,502-575,683-697,896-897,903-959;301-345,382-467,473-475,502-575,683-697,896-959;301-345,382-442,446-450,457-464,472-475,487-490,502-575,683-698,896-959;302-346,382-442,446-450,457-463,472-478,487-490,502-575,683-697,896-959;302-347,382-442,448-450,457-463,474-478,487-491,499-574,683-697,900-959;303-347,383-442,448-451,456-463,474-478,485-573,683-696,900-903,907-959;303-348,383-442,449-463,468-468,474-477,485-485,489-571,683-695,900-903,908-959;304-349,383-442,449-453,458-463,468-468,474-477,489-502,507-571,683-695,900-903,909-959;305-341,345-349,384-443,450-453,458-464,468-468,474-477,489-489,493-500,509-571,683-694,899-903,909-959;305-340,389-444,451-451,459-477,486-488,493-499,510-570,683-694,899-899,903-904,910-959;305-340,393-442,459-466,471-479,485-488,493-499,510-570,683-694,903-903,911-959;302-340,393-442,459-466,471-480,485-488,498-499,511-570,683-694,903-903,911-959;302-341,393-441,456-466,471-488,499-499,512-570,683-694,902-903,911-959;302-303,307-341,393-440,459-466,471-486,512-570,683-694,903-903,910-959;301-303,308-342,393-439,459-461,465-478,483-484,512-570,574-578,683-694,903-903,909-959;297-297,301-303,309-341,393-439,460-461,465-478,512-575,683-694,909-949,954-959;298-303,309-341,394-439,465-478,513-570,574-575,683-694,909-949,955-959;298-305,309-339,394-437,462-466,471-475,514-570,574-575,683-694,908-912,916-949,955-959;299-303,307-338,395-437,462-463,514-570,576-578,683-694,907-910,916-948,955-959;302-303,307-338,395-436,462-463,515-570,576-578,683-694,908-910,916-947,955-959;235-235,307-338,395-436,516-570,576-577,684-695,916-947,956-959;233-237,312-338,395-436,517-570,575-577,684-695,916-946,956-959;232-238,312-338,373-381,395-436,518-570,576-577,684-697,913-946,956-959;231-239,312-338,371-436,518-570,577-577,684-698,913-946,957-959;229-239,312-338,351-351,364-438,520-569,684-699,911-948,958-959;228-241,311-343,350-352,358-435,522-568,684-700,913-950,958-959;226-241,310-435,523-568,677-679,684-701,914-918,923-951,958-959;226-242,310-435,524-567,676-701,915-918,923-952,958-959;225-244,309-432,526-566,684-701,917-918,923-953,958-959;225-245,308-427,432-432,529-566,685-701,920-954,958-959;224-246,308-426,530-566,685-701,927-959;224-246,308-424,530-566,685-701,927-959;224-247,307-422,532-565,685-701,927-959;224-248,307-421,533-565,685-701,925-959;225-249,307-420,536-565,618-618,685-702,923-959;225-250,307-420,536-566,588-632,685-702,923-959;225-254,306-420,536-635,686-703,922-928,932-959;225-255,306-420,537-643,686-703,921-928,935-959;226-256,305-419,537-645,686-703,921-928,935-959;226-257,305-417,537-645,687-703,742-746,920-927,935-959;226-254,304-416,541-646,687-703,742-749,920-927,935-959;226-254,302-415,549-647,687-703,741-751,919-927,932-938,944-959;226-254,301-415,549-647,687-703,741-752,919-938,945-959;227-254,301-414,549-647,687-703,741-758,921-931,936-937,946-959;124-124,228-254,290-414,549-648,656-659,687-703,741-758,921-925,937-937,948-959;118-126,228-254,285-414,548-648,657-659,687-703,741-758,925-925,950-959;117-128,228-254,282-414,548-648,658-659,688-690,695-695,699-703,741-758,925-925,950-959;116-140,229-254,263-264,274-415,548-648,658-659,688-690,695-695,699-703,741-760,925-925,952-959;115-142,230-254,260-265,271-415,548-650,658-660,688-690,695-695,699-710,741-760,956-959;113-143,230-254,260-416,548-668,680-712,740-757,958-959;112-144,231-416,466-474,548-669,675-713,740-745,750-757,958-959;107-146,231-416,466-481,547-714,740-745,750-757,959-959;106-149,160-160,231-417,464-490,547-716,739-745,750-757;106-149,160-163,231-361,367-418,464-492,547-717,737-745,752-757;106-149,161-164,231-359,367-419,463-493,547-718,734-745,752-757,803-808;106-149,161-162,231-355,367-419,461-494,546-719,731-747,752-757,798-808;106-149,161-162,231-352,367-419,459-496,546-721,727-757,797-811;105-149,156-162,232-345,377-419,456-499,546-757,796-814;105-164,232-344,378-420,456-500,545-757,795-814;105-165,232-341,381-420,456-502,545-757,791-817;105-222,231-341,381-420,455-504,545-730,747-757,785-819;105-341,381-420,455-505,545-730,756-757,780-819;105-341,381-420,454-505,545-730,778-821;105-341,381-421,453-506,545-731,772-821,826-832;104-343,381-421,453-507,544-560,564-731,769-836;95-343,381-421,452-507,544-560,567-588,593-593,599-730,767-837;92-345,381-421,452-508,544-560,568-583,605-730,766-837;78-341,381-421,452-508,544-560,569-581,607-730,765-838;74-338,381-422,452-508,536-536,544-560,572-578,607-729,763-839;73-337,381-423,451-508,536-537,544-560,572-578,585-585,607-729,763-840;71-244,249-251,257-257,262-337,381-423,451-508,533-537,544-560,573-578,582-585,608-728,762-841;70-244,265-331,335-335,381-424,451-508,530-538,544-560,573-584,608-727,762-845;71-244,267-328,381-425,451-507,528-539,544-560,574-582,608-624,632-726,761-844;71-244,268-328,381-425,451-507,527-539,544-560,574-578,582-582,607-624,633-726,761-844;72-242,270-328,382-426,451-507,525-540,544-560,574-576,603-624,634-725,760-844;72-240,272-328,338-339,383-428,433-435,451-506,523-540,544-560,603-621,634-722,760-849;73-238,274-328,337-341,383-435,452-506,521-560,606-621,634-679,689-721,760-849;73-237,274-328,336-343,384-435,452-506,521-560,607-621,634-679,689-720,760-849;73-235,276-328,334-345,385-435,454-505,519-560,608-608,613-617,634-679,689-718,760-849;73-234,277-328,334-345,385-435,455-505,517-547,556-556,613-614,634-680,687-693,699-718,760-847;74-233,278-345,386-438,456-505,515-547,613-614,629-630,634-681,687-690,700-718,760-847;74-231,278-345,386-442,457-505,514-547,613-614,627-630,634-690,700-718,760-847,851-851;74-230,280-349,387-447,458-547,613-614,622-629,634-690,700-718,760-851;74-229,282-348,387-448,460-547,610-614,621-628,634-690,700-719,760-852;75-228,282-337,342-345,387-452,460-461,465-547,609-627,635-692,700-719,760-852;75-227,282-337,343-345,387-456,460-461,465-547,609-618,622-627,635-693,700-719,760-852;75-227,281-281,285-329,334-335,343-344,387-461,465-547,608-618,623-627,635-694,700-721,760-852;75-227,286-329,387-547,608-618,624-626,635-694,700-721,761-852;75-226,287-329,388-548,608-617,635-692,700-722,761-852;75-226,288-329,389-548,608-616,635-689,700-722,761-852;75-225,288-330,389-548,608-609,613-614,635-688,700-723,762-852;75-223,288-329,390-548,613-614,635-679,684-688,699-724,762-851;75-221,289-328,392-548,613-613,636-679,686-686,700-724,763-848;76-106,122-220,289-328,393-548,636-679,700-724,763-848;76-102,129-220,290-328,393-542,636-679,701-724,764-848;79-96,131-219,290-328,393-535,636-672,701-724,764-847;80-90,137-219,290-326,394-530,637-672,701-725,765-847;82-82,138-218,291-324,394-529,638-672,701-725,766-846;141-207,291-321,396-527,638-671,701-725,767-846;142-204,292-318,396-525,641-670,701-725,769-845;146-182,187-187,292-318,387-387,396-508,512-525,641-670,701-725,769-845;148-180,292-318,387-389,394-507,524-525,642-670,700-726,771-844;152-180,292-319,389-389,398-415,420-507,524-527,642-671,698-725,773-843;156-180,292-319,389-390,398-398,424-507,526-528,642-673,696-725,775-842;157-180,292-320,389-391,398-398,425-507,527-529,642-673,696-698,702-725,776-842;160-181,293-320,389-392,398-398,428-428,436-506,528-529,642-673,703-725,769-773,775-842;162-179,293-322,387-394,398-402,428-428,436-439,448-506,528-531,642-673,704-728,737-746,759-842;165-176,294-322,383-391,397-403,428-428,436-438,448-506,528-529,642-674,704-729,735-747,749-843;166-172,294-323,383-390,397-402,428-428,436-438,448-505,528-529,642-674,704-730,735-843,856-856;294-324,382-389,397-402,428-438,445-505,524-529,642-674,704-843,855-858;294-324,381-389,396-402,429-434,445-505,522-524,528-529,642-674,705-844,851-857;295-325,382-389,397-402,433-434,443-505,641-675,706-844,851-856;295-326,382-390,398-404,434-434,441-506,641-675,706-844,850-851;295-326,383-393,398-404,434-507,640-674,706-851;295-326,383-393,400-406,434-508,640-674,707-851;294-327,383-393,400-420,428-512,639-674,707-852;294-327,378-393,400-513,639-674,707-853;294-327,373-462,467-514,638-674,707-853;294-328,353-354,370-461,467-515,638-674,707-852;293-329,352-357,367-459,482-515,638-674,707-852;293-330,351-357,366-459,483-515,638-674,706-852;293-333,351-457,487-514,624-626,636-674,706-852;293-333,349-455,489-513,622-674,704-852;292-334,348-455,490-513,541-559,574-579,623-624,629-674,703-804,808-852;292-334,348-454,491-513,537-582,629-674,699-803,817-853;292-334,343-452,492-516,533-582,608-610,629-676,699-795,818-853;292-335,343-450,494-518,530-582,601-610,629-675,699-791,819-854;292-336,344-447,495-520,527-583,601-610,629-675,699-791,820-858;292-336,344-446,497-521,526-585,601-610,615-616,622-625,629-675,698-790,820-856;292-336,344-442,498-590,599-610,615-617,621-675,696-790,820-856;292-334,342-437,500-610,615-617,623-675,694-790,820-856;292-334,338-432,501-610,615-616,623-676,692-789,822-857;292-334,338-431,502-610,615-616,623-675,691-788,822-859;292-429,503-616,622-675,689-787,822-860;292-425,506-675,687-787,823-861;292-423,507-675,685-785,823-861;292-420,509-676,683-784,824-862;292-416,513-783,824-864;292-411,515-780,824-833,838-865;292-407,516-777,824-833,838-865;291-401,518-771,823-833,838-866;292-397,520-722,727-761,823-833,838-867;292-397,522-719,728-751,823-834,839-868;292-397,522-718,728-745,823-835,839-868;292-395,531-717,731-736,742-745,820-835,840-871;292-390,534-715,731-738,743-745,820-822,827-827,831-833,840-873;292-389,537-714,723-726,731-737,744-745,845-876;293-389,538-713,723-726,731-736,744-745,851-878;293-308,313-378,382-389,540-711,720-730,735-735,744-745,851-861,865-878;294-307,313-375,383-389,541-710,720-730,743-745,851-859,865-878;296-302,313-375,383-389,543-708,720-730,743-746,851-859,865-875;296-301,313-375,383-389,543-707,716-734,743-746,753-755,851-859,865-874;300-300,313-388,544-706,715-736,740-758,851-860,865-871;312-384,545-704,715-735,740-760,851-871;312-370,374-384,547-702,714-734,742-753,757-760,851-862,866-866;312-370,374-384,549-701,713-734,742-753,757-760,851-862,866-866;313-357,363-370,374-382,553-699,713-729,742-751,852-862,866-866;314-357,364-370,374-382,561-697,713-727,742-745,852-865;315-357,364-380,564-695,712-727,852-865;315-357,364-370,374-378,565-695,712-727,852-865;316-368,375-375,568-695,711-728,852-865;316-367,571-691,714-715,719-720,725-729,852-865;317-366,574-675,681-690,853-866;318-366,575-674,682-684,688-690,853-856;320-366,578-673;324-366,579-670;325-326,330-366,580-670;330-366,581-670;330-372,582-670;330-373,586-668;331-373,586-667;331-373,596-667;331-365,369-373,596-667;331-365,370-370,596-667;331-365,596-667;331-365,597-667;331-365,599-667;331-365,600-667;331-366,600-668;331-364,600-668;323-323,331-364,601-671;323-323,331-364,601-671;323-323,331-364,601-671;323-323,331-364,601-670;323-323,330-365,601-667;323-323,330-372,601-667;323-324,331-366,370-374,601-667;323-325,331-366,370-376,601-667;322-326,331-366,370-373,601-667;322-322,331-362,367-373,601-667;321-322,331-362,367-373,601-668;321-322,331-362,367-372,601-668;321-323,331-372,601-667;321-321,331-372,601-667;321-321,330-364,601-667;321-321,327-361,601-667;321-322,327-361,602-667;321-323,327-361,602-668;323-361,602-668;323-361,602-668;323-324,330-361,602-668;330-361,602-668;330-361,602-671;330-364,602-674;330-362,602-678;330-361,602-678;330-361,602-679;330-361,602-680;330-361,602-683;330-361,602-684;258-265,330-361,602-684;249-269,330-361,602-687;244-272,330-361,601-688;65-70,231-232,242-272,330-361,601-688,713-713;58-79,226-274,330-361,601-690,712-714;57-88,221-276,330-361,601-691,700-700,711-713;56-95,219-277,330-361,600-693,700-701,711-713;55-97,216-278,330-361,600-701,711-713;53-99,213-279,330-361,474-482,600-701,711-712;52-100,211-279,330-361,464-488,600-635,641-703,711-711;52-101,209-279,330-361,459-492,599-635,641-704,711-711;51-102,208-279,330-361,458-493,599-635,641-705,711-711;51-102,207-279,330-361,456-496,599-635,641-714;51-106,206-279,324-324,330-361,453-497,599-635,641-713;51-103,205-279,323-324,330-361,451-499,599-635,641-709;51-103,205-279,322-324,330-361,449-500,599-635,641-709;50-103,205-279,323-361,447-501,599-634,642-709,814-815;50-103,204-279,328-361,439-502,599-634,644-708,800-816;50-103,204-279,328-361,437-514,599-633,646-707,792-823;50-103,204-278,328-362,437-515,599-633,648-706,788-823;51-103,204-278,327-362,437-518,599-633,649-706,781-825;51-103,204-277,326-362,433-520,599-633,651-706,776-826;51-103,205-276,324-362,432-520,599-632,652-706,773-827;50-103,205-275,323-363,431-520,598-632,653-706,772-828;50-103,205-274,322-364,428-532,598-631,655-706,770-829;50-103,205-272,321-364,425-532,598-631,655-706,769-829;50-105,133-134,205-271,320-364,424-532,598-631,655-707,769-829;50-157,205-270,312-313,318-365,424-532,597-630,655-708,768-829,878-880;50-173,206-268,313-366,375-375,423-532,596-629,654-710,766-828,878-881,905-905;50-176,207-266,313-367,374-375,422-532,596-628,657-711,766-828,880-881,904-904;46-177,208-266,313-368,373-376,421-532,596-628,660-713,766-828,881-881,890-895,904-904;38-179,209-264,311-381,421-532,595-628,662-714,765-827,881-881,890-897,904-904;38-180,209-264,309-387,420-532,595-626,663-715,765-827,881-881,890-904;38-183,209-264,269-270,276-302,307-388,420-532,595-626,656-656,663-716,765-827,877-883,890-905;38-53,57-184,209-389,419-532,595-626,656-657,663-717,765-827,836-843,873-883,890-904;37-40,45-52,60-392,419-531,595-626,656-718,764-844,862-903,909-909;36-40,45-52,60-393,420-531,595-628,656-665,669-718,764-844,853-903,909-909;34-40,45-52,60-396,420-531,556-560,593-628,655-657,661-664,672-719,764-846,850-903,907-909;34-35,40-40,45-55,59-342,347-397,420-531,555-563,588-628,655-657,661-664,673-720,764-909;40-55,61-341,348-409,420-565,588-628,654-657,661-664,677-721,758-901,907-910;41-56,61-341,348-568,588-628,654-665,680-721,752-901,907-911;41-45,49-56,61-341,348-571,578-579,586-628,653-656,663-664,683-723,746-901,909-911;41-44,49-55,61-342,348-571,578-579,584-628,652-655,663-663,684-901,909-911;33-36,41-43,49-49,55-55,60-573,577-579,583-629,654-654,684-688,693-901,909-915;33-36,40-43,55-55,60-624,695-901,909-915;37-43,55-55,59-621,695-901,909-915;37-43,55-621,695-901,909-915;37-43,53-619,631-633,690-690,695-903,909-910;37-46,50-619,627-633,688-690,695-908;36-619,626-634,688-900,904-908;35-640,682-682,688-897,908-908;34-336,345-349,354-640,644-645,682-682,687-894;33-333,354-645,682-894;33-126,135-333,356-645,680-894;34-113,124-125,171-333,357-645,678-894;34-113,183-327,332-335,359-645,673-888,893-893;34-113,185-326,332-338,359-647,672-888,893-893;33-114,197-324,334-338,367-661,665-888,893-893;33-114,199-324,335-338,373-888,893-897;32-112,208-324,336-338,377-889,893-897;32-110,211-321,325-325,377-419,424-858,865-880,893-897;31-110,213-321,325-325,377-417,429-855,866-878,893-897;30-95,100-107,218-321,377-417,429-855,866-873,877-877,892-897;29-95,100-106,220-322,377-417,429-579,592-855,868-873,887-899;28-95,100-105,224-322,376-416,429-579,595-855,868-868,887-899;28-103,225-322,376-416,421-422,429-579,595-856,886-899;27-86,96-98,102-102,225-311,315-322,376-416,422-587,595-857,885-885,889-900;26-86,96-98,226-305,309-311,316-323,376-416,423-590,595-856,883-884,889-897;25-84,96-98,227-304,319-323,376-413,426-546,567-585,595-856,889-896;25-84,91-97,228-304,319-323,376-412,432-544,568-585,594-854,889-895;24-84,89-95,228-295,303-304,319-323,375-411,441-537,541-543,569-585,591-854,889-893;23-80,84-94,230-232,236-293,317-323,373-411,441-441,447-447,451-454,458-489,494-531,542-543,570-585,590-840,849-854;23-79,84-89,230-232,236-286,308-323,371-410,509-509,542-542,570-586,590-761,768-777,783-833,849-855;22-78,85-89,236-276,308-323,370-409,570-570,577-586,590-596,600-761,768-777,783-832,849-855;21-77,86-89,238-276,308-318,322-324,369-408,578-586,592-594,600-761,772-777,783-829,849-854;21-76,238-276,308-318,323-327,367-407,579-586,600-737,744-763,772-827,850-854;20-75,238-241,245-276,280-281,308-314,323-327,366-407,579-587,599-601,607-737,747-764,774-825,854-854;19-75,238-241,245-280,308-314,323-327,365-405,579-587,599-599,609-737,747-763,774-810;19-74,238-241,245-279,322-328,363-405,579-589,613-738,747-762,774-793;18-74,238-241,245-279,322-322,327-330,363-404,580-589,618-720,726-734,747-762,774-783;18-72,236-237,245-279,327-334,362-403,580-586,619-628,634-718,728-732,746-752,759-762,773-773;18-72,236-237,245-280,327-336,362-402,580-586,619-628,634-688,695-717,729-731,743-748,760-765;17-71,237-237,245-280,296-296,325-336,360-401,580-586,628-628,634-682,695-715,760-760;17-70,245-280,293-296,327-332,360-400,580-590,596-596,632-679,695-709;15-68,245-280,292-297,327-330,359-399,580-597,632-675,689-707;14-68,245-281,292-297,327-330,358-398,580-597,632-674,689-707;14-67,245-281,292-297,330-330,356-397,579-595,629-671,688-707;14-66,246-281,292-297,356-396,579-595,628-666,687-707;13-64,246-281,291-299,355-395,579-595,631-659,687-703,707-707;13-63,246-281,290-299,355-395,579-587,594-595,634-658,687-702;12-63,246-299,354-393,579-585,638-647,652-652,687-692;11-61,247-288,293-299,354-393,579-585,638-647;11-60,247-288,293-299,354-393,579-585,638-645;11-59,247-288,294-300,353-393,579-585,645-645;10-57,247-288,294-297,352-388,393-393,579-583,645-645;9-55,242-288,352-386,579-583,645-647;9-55,242-289,352-386,579-583,646-648;9-52,242-291,351-385,579-582;7-51,242-289,349-384;6-49,243-289,334-334,347-384;6-48,243-243,247-289,332-334,347-383;5-47,243-243,247-292,329-332,341-341,346-383;5-45,243-243,247-295,329-330,341-383;3-45,249-297,315-318,322-323,328-330,339-381;2-44,249-299,315-318,322-330,338-381;0-44,250-301,315-330,335-381;0-44,250-303,315-382;0-45,251-307,314-382;0-45,251-383;0-47,251-383;0-47,252-384;0-47,253-382;0-47,253-382;0-47,253-381;0-47,254-381;0-46,254-381;0-46,254-381;0-45,254-382,514-515;0-45,250-250,254-383,513-521;0-45,250-383,511-523;0-44,249-381,453-453,470-498,502-524;0-44,254-254,258-379,441-532,537-547;0-44,258-377,439-547;0-43,258-377,438-548;0-43,258-377,437-548;0-43,260-372,377-377,436-548;0-43,262-371,436-548;0-43,262-371,435-549;0-43,263-371,434-549;0-43,265-374,433-550;0-43,266-374,432-550;0-44,267-373,432-551;0-44,267-273,282-373,432-558;0-44,268-272,284-373,432-559;0-44,271-271,284-284,289-372,429-559;0-44,284-284,290-372,428-559;0-44,284-284,294-372,425-559;0-43,300-372,423-559;0-43,303-372,421-558;0-43,304-372,420-558;0-42,306-371,417-558;0-41,307-371,416-558;0-41,307-370,413-558;0-1,5-40,308-370,413-559;0-1,6-40,309-369,411-564;0-1,6-39,309-368,409-564;0-1,6-35,309-366,408-565;0-1,6-35,309-366,406-565;6-35,309-365,404-566;6-34,309-365,402-566;6-32,309-365,400-566;6-32,309-364,399-567;6-31,311-364,397-567;6-29,311-363,396-567;6-29,312-362,394-568;6-29,312-362,394-568;5-32,312-362,395-568;4-31,312-362,395-568;5-29,312-361,396-569;5-29,312-361,396-569;6-28,312-360,398-568;7-26,313-358,398-565;7-25,313-358,398-538,553-553,558-560;8-23,315-358,398-536,553-553,559-559;9-22,316-324,332-358,397-533,553-553;9-21,316-322,332-357,396-397,403-531,553-554;9-20,318-321,332-357,395-397,403-530,554-555;9-19,327-327,331-357,365-370,395-396,403-524,528-529,555-556;9-17,326-373,401-523,529-529,557-561;10-16,324-374,401-523,529-529,557-560;11-16,319-319,323-374,401-523,530-530,543-543;11-16,319-374,401-523,541-543;11-16,319-374,390-395,399-523,541-542;12-14,319-523,540-540;13-14,319-523,538-540;14-14,319-523,538-540;14-14,319-543;315-328,332-555;315-328,333-558;315-327,333-562;313-318,334-571;311-318,336-572;310-318,336-572;310-318,336-572;338-572,579-582,594-595;338-572,579-581,593-595;338-572,579-581,592-595;336-581,591-595;335-581,589-595;334-588,592-596;334-587,593-596;335-581,594-597;335-581,594-597';
const walkRows=WALK_ROWS_DATA.split(';').map(row=>{
 if(!row)return [];
 return row.split(',').map(span=>span.split('-').map(Number));
});
function walkableAt(x,y){
 const ix=Math.floor(x),iy=Math.floor(y);
 if(ix<0||iy<0||ix>=960||iy>=540)return false;
 const spans=walkRows[iy];
 for(let i=0;i<spans.length;i++){
   if(ix>=spans[i][0]&&ix<=spans[i][1])return true;
 }
 return false;
}
function canMoveTo(x,y){
 const r=8,samples=[[0,0],[r,0],[-r,0],[0,r],[0,-r],[6,6],[-6,6],[6,-6],[-6,-6]];
 return samples.every(([ox,oy])=>walkableAt(x+ox,y+oy));
}
// Eli: four-view school uniform sprite sheet supplied by the user.
const heroSprites={down:new Image(),up:new Image(),left:new Image(),right:new Image()};
heroSprites.down.src='assets/images/eli-depan.png';
heroSprites.up.src='assets/images/eli-belakang.png';
heroSprites.left.src='assets/images/eli-kiri.png';
heroSprites.right.src='assets/images/eli-kanan.png';
// Pak Dedie remains the school principal in his original batik outfit.
const principalSprites={down:new Image()};
principalSprites.down.src='assets/images/pak-dedie-depan.png';
const npcSprites={};
['bu-ester','kak-dina','pak-arman','raka','maya','beni'].forEach(k=>{
 npcSprites[k]={down:new Image(),up:new Image(),left:new Image(),right:new Image()};
 npcSprites[k].down.src='assets/images/'+k+'-depan.png';
 npcSprites[k].up.src='assets/images/'+k+'-belakang.png';
 npcSprites[k].left.src='assets/images/'+k+'-kiri.png';
 npcSprites[k].right.src='assets/images/'+k+'-kanan.png';
});
function npcSpriteKey(n){
 const name=(n.name||'').toLowerCase();
 if(name.includes('sarah'))return 'bu-ester';
 if(name.includes('dina'))return 'kak-dina';
 if(name.includes('maya'))return 'maya';
 if(name.includes('beni'))return 'beni';
 if(name.includes('arman'))return 'pak-arman';
 if(name.includes('raka'))return 'raka';
 return null;
}
let facing='down';

const save=()=>{try{localStorage.setItem('jejakKasihSave',JSON.stringify(state))}catch(e){}};
const load=()=>{try{const s=JSON.parse(localStorage.getItem('jejakKasihSave'));if(s)state={...state,...s}}catch(e){}};
const music=new Audio('assets/audio/musik-latar-original.wav');music.loop=true;music.volume=.17;
function startMusic(){if(state.music)music.play().catch(()=>{})}
function sfx(freq=600,d=.07){if(!state.sfx)return;try{let a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=freq;g.gain.value=.04;o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.stop(a.currentTime+d)}catch(e){}}
function missionSuccessSound(){
 if(!state.sfx)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  const a=new AC();
  const notes=[523.25,659.25,783.99,1046.5];
  notes.forEach((freq,i)=>{
   const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.13;
   o.type='sine';o.frequency.setValueAtTime(freq,t);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.075,t+.025);
   g.gain.exponentialRampToValueAtTime(.0001,t+.32);
   o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.34);
  });
  setTimeout(()=>a.close().catch(()=>{}),1000);
 }catch(e){}
}
function notify(t){$('notice').textContent=t;$('notice').hidden=false;setTimeout(()=>$('notice').hidden=true,2400);sfx(720)}
function relocateToWalkable(){
 if(canMoveTo(state.px,state.py))return;
 for(let radius=4;radius<=240;radius+=4){
   for(let a=0;a<Math.PI*2;a+=Math.PI/24){
     const x=state.px+Math.cos(a)*radius,y=state.py+Math.sin(a)*radius;
     if(canMoveTo(x,y)){state.px=x;state.py=y;return}
   }
 }
 state.px=480;state.py=380;
}
function current(){return state.done.length}
function activeMission(){return missions[current()]||null}
function target(){return !prologDone?{x:479,y:205,name:'Taman Desa'}:activeMission()?{...activeMission(),name:activeMission().loc}:{x:477,y:510,name:'Panggung Desa'}}
function updateHUD(){let m=activeMission();$('life').textContent=state.life+'/3';$('score').textContent=state.score;$('stars').textContent=state.done.length+(state.reflected?1:0);$('phase').textContent=!prologDone?'PROLOG':m?'LEVEL '+(current())+' · MISI '+current():'REFLEKSI AKHIR';$('missionTitle').textContent=!prologDone?'Panggilan untuk Menjadi Berkat':m?m.title:'Laporan Akhir Petualangan';$('missionHint').textContent=!prologDone?'Temui Pak Dedie di Taman Desa.':m?'Temui '+m.npc+' di '+m.loc+'.':'Pergilah ke Panggung Desa untuk refleksi akhir.';updateJournal()}
function updateJournal(){$('journalContent').innerHTML='<p><b>Misi selesai:</b> '+state.done.length+'/5</p>'+missions.map((m,i)=>`<p>${state.done.includes(i)?'⭐':'🔒'} <b>${m.title}</b><br><small>${m.verse} · ${m.value}</small></p>`).join('')}
function draw(){
 ctx.clearRect(0,0,960,540);
 if(mapArt.complete&&mapArt.naturalWidth)ctx.drawImage(mapArt,0,0,960,540);
 else {ctx.fillStyle='#75b879';ctx.fillRect(0,0,960,540)}
 // Interactive character/NPC placements are aligned with landmarks in the illustrated village.
 const idleTime=performance.now()/1000;
 npcs.forEach((n,index)=>{
   const phase=idleTime*1.15+index*1.37;
   const drift=Math.sin(phase)*3.2;
   const bob=Math.sin(phase*1.8)*1.1;
   const nx=n.x+drift, ny=n.y+bob;
   if(n.kind==='mentor'){
     const spr=principalSprites.down;
     if(spr.complete&&spr.naturalWidth)ctx.drawImage(spr,nx-23,ny-75,46,75);
     else {ctx.font='30px serif';ctx.fillText('👨🏻‍🏫',nx-14,ny)}
   } else {
     const key=npcSpriteKey(n), group=n.name==='Maya & Beni';
     const spr=key?npcSprites[key].down:null;
     if(spr&&spr.complete&&spr.naturalWidth)ctx.drawImage(spr,nx-17,ny-70,34,70);
     else {ctx.font='28px serif';ctx.fillText(n.emoji,nx-14,ny)}
     if(group){
       const second=npcSprites['beni'].down;
       if(second&&second.complete&&second.naturalWidth)ctx.drawImage(second,nx+16,ny-70,34,70);
     }
   }
   ctx.font='bold 11px sans-serif';
   ctx.textAlign='center';
   const labelWidth=Math.ceil(ctx.measureText(n.name).width)+16;
   const labelX=nx-labelWidth/2, labelY=ny-88;
   // Reserve the upper instruction banner area so NPC name tags never cover mission text.
   const overlapsInstruction = labelY < 158 && labelX < 790 && labelX+labelWidth > 170;
   if(!overlapsInstruction){
     ctx.fillStyle='rgba(255,255,255,0.98)';
     ctx.strokeStyle='rgba(49,75,58,0.75)';
     ctx.lineWidth=1;
     if(typeof ctx.roundRect==='function'){
       ctx.beginPath();ctx.roundRect(labelX,labelY,labelWidth,20,7);ctx.fill();ctx.stroke();
     }else{
       ctx.fillRect(labelX,labelY,labelWidth,20);ctx.strokeRect(labelX,labelY,labelWidth,20);
     }
     ctx.fillStyle='#243b2d';
     ctx.fillText(n.name,nx,labelY+14);
   }
   ctx.textAlign='left';
 });
 // Player sprite uses the supplied four-view character artwork.
 const spr=heroSprites[facing]||heroSprites.down;
 if(spr.complete&&spr.naturalWidth)ctx.drawImage(spr,state.px-23,state.py-72,46,72);
 else {ctx.font='32px serif';ctx.fillText('🧑🏻‍🎓',state.px-16,state.py)}
 ctx.fillStyle='#17352c';ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.fillText('ELI',state.px,state.py+8);ctx.textAlign='left';
 const t=target();ctx.strokeStyle='#ffe36a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(t.x,t.y-22,21,0,Math.PI*2);ctx.stroke();
}
function nearest(){let best=null,dist=999;for(const n of npcs){let d=Math.hypot(n.x-state.px,n.y-state.py);if(d<58&&d<dist){best=n;dist=d}}return best}
function updateCompass(){let t=target(),dx=t.x-state.px,dy=t.y-state.py,angle=Math.atan2(dy,dx)*180/Math.PI;$('compassArrow').style.transform=`rotate(${angle+90}deg)`;$('compassText').textContent=t.name;let n=nearest();$('nearHint').hidden=!n;$('touchTalk').hidden=!n}
function loop(ts){let dt=Math.min(.04,(ts-last)/1000||0);last=ts;if(!$('gameScreen').hidden&&!$('dialogModal').hidden===false){}if(!$('gameScreen').hidden&&$('dialogModal').hidden&&$('activityModal').hidden){let dx=0,dy=0;if(keys.ArrowLeft||keys.a)dx--;if(keys.ArrowRight||keys.d)dx++;if(keys.ArrowUp||keys.w)dy--;if(keys.ArrowDown||keys.s)dy++;dx+=joyX;dy+=joyY;if(dx||dy){if(Math.abs(dx)>Math.abs(dy))facing=dx>0?'right':'left';else facing=dy>0?'down':'up';let len=Math.hypot(dx,dy);const stepX=dx/len*170*dt,stepY=dy/len*170*dt;
 const nextX=Math.max(10,Math.min(950,state.px+stepX));
 const nextY=Math.max(10,Math.min(530,state.py+stepY));
 // Axis-separated collision lets Eli slide along path edges without crossing roofs, trees or walls.
 if(canMoveTo(nextX,state.py))state.px=nextX;
 if(canMoveTo(state.px,nextY))state.py=nextY;if(Math.random()<.025)sfx(170,.025);updateCompass()}}draw();requestAnimationFrame(loop)}
function openDialog(n){state.activeNpc=n;state.dialogPage=0;$('dialogModal').hidden=false;$('speakerName').textContent=n.name;const portraitKey=n.kind==='mentor'?'pak-dedie':npcSpriteKey(n);
if(n.name==='Maya & Beni'){
 $('portrait').innerHTML='<div class="portrait-pair"><img src="assets/images/maya-depan.png" alt="Maya"><img src="assets/images/beni-depan.png" alt="Beni"></div>';
}else{
 $('portrait').innerHTML=portraitKey?`<img src="assets/images/${portraitKey==='pak-dedie'?'pak-dedie-depan':portraitKey+'-depan'}.png" alt="${n.name}">`:n.emoji;
}$('dialogChoices').innerHTML='';let pages=n.kind==='mentor'?['Eli, desa kita adalah tempat kita hidup bersama. Setiap orang memiliki tanggung jawab untuk menjaga kebaikan bersama.','Belajarlah dari Yesus. Ia mengasihi, melayani, dan peduli kepada setiap orang. Hari ini kamu akan menghadapi beberapa persoalan di desa.','Ingat, kasih bukan hanya diucapkan. Kasih harus diwujudkan melalui tindakan.']:n.mi!==undefined?missions[n.mi].dialog:[];n.pages=pages;showPage()}
function showPage(){let n=state.activeNpc,pg=n.pages[state.dialogPage];$('pageNo').textContent=(state.dialogPage+1)+' / '+n.pages.length;$('dialogText').textContent='';$('dialogNext').hidden=false;typed=false;clearInterval(typingTimer);let i=0;typingTimer=setInterval(()=>{if(i<pg.length){$('dialogText').textContent+=pg[i++]}else{clearInterval(typingTimer);typed=true}},18)}
function nextDialog(){let n=state.activeNpc;if(!typed){clearInterval(typingTimer);$('dialogText').textContent=n.pages[state.dialogPage];typed=true;return}if(state.dialogPage<n.pages.length-1){state.dialogPage++;showPage();return}$('dialogModal').hidden=true;if(n.kind==='mentor'){prologDone=true;state.prologDone=true;save();notify('Jurnal petualangan diterima! Temui Nenek Sarah.');updateHUD();updateCompass()}else if(n.mi!==undefined){if(n.mi!==current()){notify('Selesaikan misi sebelumnya terlebih dahulu.');return}openActivity(n.mi)}}
function openActivity(i){state.activity=i;let m=missions[i];$('activityModal').hidden=false;$('activityTitle').textContent=m.title;$('activityQuestion').innerHTML='<b>'+m.q+'</b><br><small>Materi Alkitab: '+m.verse+'</small><br><small>Nilai karakter: '+m.value+'</small>';$('answerChoices').innerHTML='';$('feedback').textContent='';$('retryBtn').hidden=true;$('backVillage').hidden=true;m.opts.forEach((o,j)=>{let b=document.createElement('button');b.textContent=o;b.onclick=()=>answer(j);$('answerChoices').appendChild(b)})}
function answer(j){let m=missions[state.activity];$('feedback').textContent=m.feedback[j];if(j===m.correct){$('feedback').textContent+=' '+m.msg;$('feedback').style.color='#246344';$('answerChoices').querySelectorAll('button').forEach(b=>b.disabled=true);if(!state.done.includes(state.activity)){state.done.push(state.activity);state.score+=100;save()}$('retryBtn').hidden=true;$('backVillage').hidden=false;missionSuccessSound();updateHUD()}else{$('feedback').style.color='#a44335';$('retryBtn').hidden=false;sfx(180,.16)}}
function placeNearMissionNpc(i){
 const n=missions[i],cx=n.x,cy=n.y;
 // Prefer the accessible approach below/left of the NPC, then search the surrounding path.
 for(let radius=28;radius<=100;radius+=4){
   for(let step=0;step<48;step++){
     const a=Math.PI+(step/48)*Math.PI*2;
     const x=cx+Math.cos(a)*radius,y=cy+Math.sin(a)*radius;
     if(canMoveTo(x,y)){state.px=x;state.py=y;return true}
   }
 }
 state.px=cx;state.py=cy+55;relocateToWalkable();
 return canMoveTo(state.px,state.py);
}
function finishBack(){
 let i=state.activity;
 $('activityModal').hidden=true;
 placeNearMissionNpc(i);
 joyX=0;joyY=0;joyPointer=null;
 const knob=$('joystickKnob');if(knob)knob.style.transform='translate(-50%,-50%)';
 save();updateCompass();updateHUD();
 if(state.done.length===5){notify('Semua misi selesai! Pergilah ke Panggung Desa.')}
 else notify('Misi selesai! Tujuan berikutnya terbuka.')
}
function reflection(){if(!state.done.includes(4)||state.reflected)return;state.activeNpc={name:'Pak Dedie',emoji:'👨🏻‍🏫',pages:['Eli, kamu telah melakukan banyak hal baik. Apa yang kamu pelajari dari perjalanan ini?','Teruslah menjadi berkat di mana pun kamu berada.']};state.dialogPage=0;$('dialogModal').hidden=false;$('speakerName').textContent='Pak Dedie';$('portrait').textContent='👨🏻‍🏫';$('dialogChoices').innerHTML='';state.activeNpc.pages=['Eli, kamu telah melakukan banyak hal baik. Apa yang kamu pelajari dari perjalanan ini?','Sekarang pilih satu komitmen tindakan nyata yang akan kamu lakukan.'];showPage();$('dialogNext').onclick=()=>{if(!typed){clearInterval(typingTimer);$('dialogText').textContent=state.activeNpc.pages[state.dialogPage];typed=true;return}if(state.dialogPage===0){state.dialogPage=1;showPage();return}$('dialogNext').hidden=true;$('dialogChoices').innerHTML='';['Menolong orang yang membutuhkan','Menjaga kebersihan lingkungan','Bersikap jujur dan adil','Melayani tanpa membeda-bedakan','Menjadi pembawa damai'].forEach(t=>{let b=document.createElement('button');b.textContent=t;b.onclick=()=>{state.reflected=true;state.score+=100;save();$('dialogModal').hidden=true;showReport()};$('dialogChoices').appendChild(b)})}}
function showReport(){let rows=missions.map((m,i)=>`<tr><td>${i+1}</td><td>${m.title}</td><td>${state.done.includes(i)?'⭐':'—'}</td><td>${state.done.includes(i)?100:0}</td></tr>`).join('')+`<tr><td>6</td><td>Refleksi</td><td>${state.reflected?'⭐':'—'}</td><td>${state.reflected?100:0}</td></tr>`;$('reportRows').innerHTML=rows;$('totalScore').textContent=state.score;$('rank').textContent=state.score>=500?'Teladan Kasih — sangat baik':state.score>=400?'Sahabat Sesama — baik':state.score>=250?'Pembelajar Peduli — terus bertumbuh':'Petualang Pemula — ayo coba lagi';$('reportModal').hidden=false}
function reset(){try{localStorage.removeItem('jejakKasihSave')}catch(e){}state={done:[],score:0,life:3,reflected:false,music:true,sfx:true,px:477,py:510};$('reportModal').hidden=true;$('infoModal').hidden=true;$('titleScreen').hidden=false;$('gameScreen').hidden=true;$('continueBtn').hidden=true;updateHUD()}
function begin(cont=false){
 if(!cont){state={done:[],score:0,life:3,reflected:false,music:true,sfx:true,px:477,py:510,prologDone:false};prologDone=false}
 else{prologDone=!!state.prologDone}
 $('titleScreen').hidden=true;
 $('gameScreen').hidden=false;
 document.body.classList.add('playing');
 // Bring the 16:9 game canvas into view immediately after the menu click.
 requestAnimationFrame(()=>{
   $('gameScreen').scrollIntoView({block:'center',inline:'center',behavior:'auto'});
   const canvas=$('world');if(canvas){canvas.setAttribute('tabindex','0');canvas.focus({preventScroll:true})}
 });
 startMusic();updateHUD();
 if(!prologDone&&state.done.length===0){notify('Selamat datang, Eli! Temui Pak Dedie di Taman Desa.')}
 else notify('Petualangan dilanjutkan.');
 updateCompass();
}
$('startBtn').onclick=()=>begin(false);$('continueBtn').onclick=()=>begin(true);$('dialogNext').onclick=nextDialog;$('retryBtn').onclick=()=>openActivity(state.activity);$('backVillage').onclick=finishBack;$('mapBtn').onclick=()=>$('mapModal').hidden=false;$('journalBtn').onclick=()=>{$('journalModal').hidden=false;updateJournal()};$('touchTalk').onclick=()=>{let n=nearest();if(n)openDialog(n)};$('restartInfo').onclick=reset;$('resetBtn').onclick=reset;
document.querySelectorAll('[data-modal]').forEach(b=>b.onclick=()=>$(b.dataset.modal).hidden=false);document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('.overlay').hidden=true);
$('musicToggle').onchange=e=>{state.music=e.target.checked;if(state.music)startMusic();else music.pause();save()};$('sfxToggle').onchange=e=>{state.sfx=e.target.checked;save()};
document.addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(k==='m')$('mapModal').hidden=false;if(k==='e'&&!$('dialogModal').hidden===false){let n=nearest();if(n)openDialog(n);else if(state.done.length===5&&Math.hypot(477-state.px,510-state.py)<90)reflection()}if(k===' '&&!$('dialogModal').hidden)nextDialog();keys[k]=true});
document.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const mobileControls=$('mobileControls'),controlToggleBtn=$('controlToggleBtn');
if(controlToggleBtn){
 controlToggleBtn.setAttribute('aria-pressed','false');
 controlToggleBtn.addEventListener('click',()=>{
   const show=mobileControls.hidden;
   mobileControls.hidden=!show;
   controlToggleBtn.setAttribute('aria-pressed',String(show));
   controlToggleBtn.title=show?'Sembunyikan kontrol sentuh':'Tampilkan kontrol sentuh';
   if(!show){joyX=0;joyY=0;for(const k of ['w','a','s','d'])keys[k]=false}
 });
}
const joystick=$('virtualJoystick'),knob=$('joystickKnob');
const touchDpad=$('touchDpad'),controlModeBtn=$('controlModeBtn');
let touchControlMode='joystick';
function setTouchControlMode(mode){
 touchControlMode=mode;
 const useDpad=mode==='dpad';
 if(joystick)joystick.hidden=useDpad;
 if(touchDpad)touchDpad.hidden=!useDpad;
 if(controlModeBtn)controlModeBtn.textContent=useDpad?'Tombol Arah ▾':'Joystick ▾';
 resetJoystick();
 for(const k of ['w','a','s','d'])keys[k]=false;
}
if(controlModeBtn)controlModeBtn.addEventListener('click',()=>setTouchControlMode(touchControlMode==='joystick'?'dpad':'joystick'));
document.querySelectorAll('#touchDpad [data-dir]').forEach(b=>{
 const k={up:'w',down:'s',left:'a',right:'d'}[b.dataset.dir];
 b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;try{b.setPointerCapture(e.pointerId)}catch(err){}});
 ['pointerup','pointerleave','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));
});
setTouchControlMode('joystick');

function updateJoystick(e){
 if(!joystick||!knob)return;
 const rect=joystick.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
 const max=rect.width*.31,dx=e.clientX-cx,dy=e.clientY-cy,len=Math.hypot(dx,dy),scale=len>max?max/len:1;
 const kx=dx*scale,ky=dy*scale;
 joyX=kx/max;joyY=ky/max;
 knob.style.transform=`translate(calc(-50% + ${kx}px),calc(-50% + ${ky}px))`;
}
function resetJoystick(){
 joyX=0;joyY=0;joyPointer=null;
 if(knob)knob.style.transform='translate(-50%,-50%)';
}
if(joystick){
 joystick.addEventListener('pointerdown',e=>{e.preventDefault();joyPointer=e.pointerId;joystick.setPointerCapture(e.pointerId);updateJoystick(e)});
 joystick.addEventListener('pointermove',e=>{if(joyPointer===e.pointerId){e.preventDefault();updateJoystick(e)}});
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>joystick.addEventListener(ev,resetJoystick));
}
$('touchTalk').addEventListener('click',()=>{const n=nearest();if(n)openDialog(n)});

canvas.addEventListener('click',()=>{let n=nearest();if(n)openDialog(n);else if(state.done.length===5&&Math.hypot(477-state.px,510-state.py)<100)reflection()});
load();relocateToWalkable();prologDone=!!state.prologDone;$('musicToggle').checked=state.music;$('sfxToggle').checked=state.sfx;$('continueBtn').hidden=!(state.done.length||state.score||prologDone);updateHUD();requestAnimationFrame(loop);
})();