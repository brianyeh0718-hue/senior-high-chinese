/*
  網站目錄資料：新增或上線一課時，只要修改這個檔案。
  - ready: true  → 首頁與冊別目錄會顯示可點選的卡片
  - ready: false → 顯示「準備中」
  - path 是相對於網站根目錄的資料夾（結尾要有 /）；冊別 id 例如 book3，課文資料夾 lesson9
  - desc 格式統一：「四個小節主題（頓號分隔）；含心智圖與 N 張學習卡」
  教科書為翰林版；其他課做到時再加入，不要先猜課名。
*/
window.SITE = {
  title: '高中國文互動教學網',
  books: [
    {
      id: 'book3',
      title: '第三冊',
      grade: '高二上・翰林版',
      path: 'book3/',
      chapters: [
        { no: '第九課', title: '一點六米寬的樓梯', path: 'book3/lesson9/', ready: true,
          desc: '題解與作者、兩道樓梯、寫作手法、主旨與思辨；含心智圖與 42 張學習卡', cover: 'book3/lesson9/assets/slides/slide01.jpg' },
        { no: '第十課', title: '草莓與灰燼——加害者的日常', path: 'book3/lesson10/', ready: true,
          desc: '題解與作者、圍牆兩側、寫作手法、主旨與思辨；含心智圖與 33 張學習卡', cover: 'book3/lesson10/assets/slides/slide01.jpg' },
        { no: '第十一課', title: '赤壁賦', path: 'book3/lesson11/', ready: true,
          desc: '題解與作者、泛舟與客之悲、蘇子之理、寫作手法與主旨；含心智圖與 35 張學習卡', cover: 'book3/lesson11/assets/slides/slide01.jpg' },
        { no: '自學選文', title: '廢墟裡的少年——兩萬名被遺忘的高風險家庭孩子們', path: 'book3/selfstudy1/', ready: true,
          desc: '題解與作者、少年群像、寫作手法與數據、主旨與思辨；含心智圖與 34 張學習卡', cover: 'book3/selfstudy1/assets/slides/slide01.jpg' }
      ]
    }
  ]
};
