// src/data.js
export const dataStructures = [
  {
    path: "dizi",
    title: "Diziler (Arrays)",
    summary:
      "Bellekte ardışık bloklar halinde yapılandırılan bu veri organizasyonu, doğrudan adresleme mekanizması sayesinde elemanlara sabit zamanlı (O(1)) erişim imkânı sunar.",
    detail: {
      content:
        "Diziler (Arrays), verileri bellekte yan yana (ardışık) hizalayan en temel ve hızlı veri yapısıdır. Bu yapı, her elemana bir indeks atanmasını sağlar; böylece aradığınız veriye kapı numarasını biliyormuşçasına O(1) sürede, yani anında ulaşabilirsiniz.Ancak bu 'sıkı düzenin' bir bedeli vardır: Aradan bir eleman silmek veya yeni birini eklemek, düzeni korumak adına diğer tüm elemanları kaydırmayı gerektirir. Bu da ekleme ve silme işlemlerini O(n) maliyetine taşır. Kısacası diziler; veriye erişimin kritik olduğu, ancak listenin boyutunun çok sık değişmediği senaryoların mutlak galibidir.",
      timeComplexity: {
        access: "O(1)",
        search: "O(n)",
        insert: "O(n)",
        delete: "O(n)",
      },
      advantages: ["Hızlı erişim", "Basit yapı"],
      disadvantages: ["Sabit boyut", "Ortaya ekleme pahalı"],
      // data.js içindeki ilgili nesnenin codeExample alanı:

      codeExample: `// 1. Tanımlama: Bellekte ardışık bloklar tahsis edilir.
const users = ["Alice", "Bob", "Charlie", "David"];

// 2. Erişim (Access): Indeks üzerinden O(1) hızında ulaşım.
const firstUser = users[0]; // "Alice"
const lastUser  = users[users.length - 1]; // "David"

// 3. Güncelleme: Mevcut indeksteki veriyi değiştirme.
users[1] = "Robert"; // ["Alice", "Robert", "Charlie", "David"]

// 4. Ekleme & Silme: O(n) maliyetli işlemler (Kaydırma gerektirir).
users.push("Eve");   // Sona ekleme: O(1)* users.shift();      // Baştan silme: O(n) (Tüm elemanlar sola kayar)

// 5. Çıktı Analizi
console.log("Güncel Liste:", users);
console.log("Toplam Eleman Sayısı:", users.length);`,

      output: `> Güncel Liste: ["Robert", "Charlie", "David", "Eve"]
> Toplam Eleman Sayısı: 4`,
      video: {
        title: "Arrays in JavaScript",
        url: "https://www.youtube.com/embed/7W4pQQ20nJg",
      },
    },
  },
  {
    path: "bagli-liste",
    title: "Bağlı Listeler (Linked Lists)",
    summary:
      "Bellek sınırlarını, dinamik düğüm yapıları aracılığıyla aşan; verileri fiziksel bellek düzeninden bağımsız olarak referanslar üzerinden birbirine bağlayan bir organizasyon modeli sunar.",
    detail: {
      content:
        "Bağlı listeler, verileri bellekte yan yana tutmak yerine, her biri kendi içinde yaşayan düğümler (nodes) halinde organize eder. Her düğüm, taşıdığı verinin yanı sıra bir sonraki düğümün adresini saklar; böylece liste, adeta birbirine zincirlenmiş halkalar gibi ilerler.Bu yapı sayesinde bağlı listeler dinamik bir yapıya sahiptir: Liste büyüdükçe veya küçüldükçe bellekte yeni alanlar açılır, eski alanlar serbest bırakılır. Araya eleman eklemek veya silmek için dizilerde olduğu gibi tüm yapıyı kaydırmaya gerek yoktur; bağlantıları güncellemek yeterlidir. Bu da ekleme ve silme işlemlerini uygun konumlarda O(1) maliyetli hale getirir.Ancak bu esnekliğin de bir bedeli vardır. Bağlı listelerde rastgele erişim mümkün değildir. Belirli bir elemana ulaşmak için listenin başından başlayıp düğüm düğüm ilerlemek gerekir. Bu nedenle arama ve erişim işlemleri O(n) zaman alır.Özetle bağlı listeler;veri boyutunun sık sık değiştiği,ekleme ve silme işlemlerinin yoğun olduğu,ancak hızlı rastgele erişimin kritik olmadığı senaryolarda dizilere karşı güçlü bir alternatiftir.",
      types: ["Tek Yönlü", "Çift Yönlü", "Dairesel"],
      timeComplexity: {
        access: "O(n)",
        insert: "O(1)",
        delete: "O(1)",
      },
      codeExample: `
  // Node sınıfı
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// LinkedList sınıfı
class LinkedList {
  constructor() {
    this.head = null; // Listenin başlangıcı
    this.size = 0;    // Eleman sayısı
  }

  // Başa eleman ekleme → O(1)
  prepend(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
  }

  // Sona eleman ekleme → O(n)
  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      this.size++;
      return;
    }

    let current = this.head;
    while (current.next) {
      current = current.next;
    }

    current.next = newNode;
    this.size++;
  }

  // Değer arama → O(n)
  find(data) {
    let current = this.head;

    while (current) {
      if (current.data === data) return current;
      current = current.next;
    }

    return null;
  }

  // Eleman silme → O(n)
  remove(data) {
    if (!this.head) return;

    // Baştaki eleman silinecekse
    if (this.head.data === data) {
      this.head = this.head.next;
      this.size--;
      return;
    }

    let current = this.head;
    while (current.next && current.next.data !== data) {
      current = current.next;
    }

    if (current.next) {
      current.next = current.next.next;
      this.size--;
    }
  }

  // Listeyi yazdırma
  print() {
    let current = this.head;
    let result = "";

    while (current) {
      result += current.data + " → ";
      current = current.next;
    }

    console.log(result + "null");
  }
}

// ===== TEST / KULLANIM =====

const list = new LinkedList();

list.append(10);
list.append(20);
list.prepend(5);
list.append(30);

list.print();
// 5 → 10 → 20 → 30 → null

console.log(list.find(20));
// Node { data: 20, next: Node }

list.remove(10);
list.print();
// 5 → 20 → 30 → null

        `,
      video: {
        title: "Linked Lists Explained",
        url: "https://www.youtube.com/embed/njTh_OwMljA",
      },
    },
  },
  {
    path: "stack",
    title: "Stack (Yığın)",
    summary:
      "Stack, Last-In First-Out (LIFO) ilkesine göre çalışan, eleman ekleme ve silme işlemlerinin yalnızca üst (top) üzerinden gerçekleştirildiği doğrusal bir veri yapısıdır.",

    detail: {
      content:
        "Stack (Yığın), Last-In First-Out (LIFO) prensibine göre çalışan doğrusal bir veri yapısıdır. Elemanlar yalnızca üst (top) adı verilen tek bir uçtan eklenir ve çıkarılır. Bu sınırlı erişim modeli, veri akışını kontrollü ve öngörülebilir hale getirir. Stack; fonksiyon çağrılarının yönetimi (call stack), geri alma (undo) işlemleri, ifade çözümleme ve bellek yönetimi gibi birçok temel bilgisayar bilimi probleminde kritik bir rol oynar.",

      operations: ["push", "pop", "peek"],
      codeExample: `
const stack = [];

// Eleman ekleme
stack.push(1);
stack.push(2);
stack.push(3);

// Eleman çıkarma (LIFO)
stack.pop();

console.log(stack); // [1, 2]
`,
      video: {
        title: "Stack Data Structure",
        url: "https://www.youtube.com/embed/KInG04mAjO0",
      },
    },
  },
  {
    path: "queue",
    title: "Queue (Kuyruk)",
    summary:
      "FIFO (First In, First Out) prensibiyle çalışan; verilerin giriş sırasına göre işlendiği, sıralı ve düzenleyici bir veri yapısıdır.",

    detail: {
      content:
        "Queue (Kuyruk), First-In First-Out (FIFO) prensibiyle çalışan doğrusal bir veri yapısıdır. Elemanlar kuyruğun arka (rear) kısmından eklenir ve ön (front) kısmından çıkarılır. Bu yapı, verilerin adil ve sıralı bir şekilde işlenmesini sağlar. Queue; görev zamanlama, işlem sıralama, veri akışı kontrolü ve asenkron sistemlerde kaynak yönetimi gibi senaryolarda yaygın olarak kullanılır.",

      codeExample:
        "// Queue (FIFO) – JavaScript Örneği\n\nconst queue = [];\n\n// Kuyruğa eleman ekleme (enqueue)\nqueue.push(1);\nqueue.push(2);\nqueue.push(3);\n\nconsole.log(queue); // [1, 2, 3]\n\n// Kuyruktan eleman çıkarma (dequeue)\nconst removedItem = queue.shift();\n\nconsole.log(removedItem); // 1\nconsole.log(queue); // [2, 3]",

      video: {
        title: "Queue Data Structure",
        url: "https://www.youtube.com/embed/XuCbpw6Bj1U",
      },
    },
  },
  {
    path: "hash-table",
    title: "Hash Table",
    summary:
      "Anahtar–değer (Key–Value) çiftleriyle çalışan, veriye doğrudan erişimi mümkün kılan ve ortalama durumda O(1) zaman karmaşıklığı sunan yüksek performanslı bir veri yapısıdır.",

    detail: {
      content:
        "Hash Table, anahtar-değer (key-value) çiftleri üzerinden çalışan ve veriye doğrudan erişim sağlamayı amaçlayan bir veri yapısıdır. Hash fonksiyonları aracılığıyla anahtarlar bellek adreslerine dönüştürülür ve bu sayede arama, ekleme ve silme işlemleri ortalama olarak sabit zamanlı (O(1)) gerçekleştirilir. Hash Table; veri indeksleme, önbellekleme (caching), kimlik doğrulama ve hızlı lookup gerektiren sistemlerin temel yapı taşlarından biridir.",

      codeExample:
        "// Hash Table – JavaScript (Map) Örneği\n\n// Yeni bir Hash Table oluşturma\nconst map = new Map();\n\n// Anahtar–değer ekleme\nmap.set('a', 1);\nmap.set('b', 2);\nmap.set('c', 3);\n\n// Değere erişme\nconsole.log(map.get('a')); // 1\n\n// Anahtarın varlığını kontrol etme\nconsole.log(map.has('b')); // true\n\n// Eleman silme\nmap.delete('c');\n\n// Tüm tabloyu yazdırma\nconsole.log(map);",

      video: {
        title: "Hash Tables Explained",
        url: "https://www.youtube.com/embed/shs0KM3wKv8",
      },
    },
  },
];

// export const algorithms = [...]
export const algorithms = [
  {
    path: "quick-sort",
    title: "Hızlı Sıralama (Quick Sort)",
    summary:
      "Böl ve yönet (Divide and Conquer) yaklaşımıyla çalışan, diziyi pivot eleman etrafında parçalara ayırarak sıralayan; pratikte son derece hızlı, ortalama O(n log n) zaman karmaşıklığına sahip verimli bir sıralama algoritmasıdır.",
    detail: {
      content:
        "Quick Sort, sıralanacak diziden bir pivot eleman seçerek, diziyi pivot değerinden küçük ve büyük elemanlar olacak şekilde iki alt kümeye ayıran (partitioning) ve bu işlemi her alt küme için özyinelemeli (recursive) olarak sürdüren, Böl ve Yönet (Divide and Conquer) yaklaşımına dayalı bir sıralama algoritmasıdır. Pivot seçimi algoritmanın performansını doğrudan etkiler; rastgele veya ortanca değere yakın bir pivot seçildiğinde algoritma ortalama durumda O(n log n) zaman karmaşıklığına ulaşır. Ancak pivotun sürekli olarak en küçük veya en büyük eleman seçildiği dengesiz bölünmelerde, algoritmanın performansı O(n²) seviyesine kadar düşebilir. Düşük ek bellek gereksinimi ve yerinde sıralama (in-place sorting) özelliği sayesinde Quick Sort, pratik uygulamalarda en yaygın kullanılan sıralama algoritmalarından biridir.",
      timeComplexity: {
        bestCase: "O(n log n)",
        average: "O(n log n)",
        worstCase: "O(n^2)",
        space: "O(log n)",
      },
      advantages: ["Hızlı (pratikte)", "Yerinde sıralama (in-place)"],
      disadvantages: ["Kararsız (Unstable)", "En kötü durum O(n²)"],
      codeExample: `
function quickSort(arr) {
    if (arr.length <= 1) { return arr; }
    const pivot = arr[arr.length - 1];
    // ... partition logic ...
}
      `,
      video: {
        title: "Quick Sort: How it works (HackerRank)",
        url: "https://www.youtube.com/embed/Vtckgz38QHs",
      },
      category: ["Sıralama", "Böl ve Yönet"],
      animation: {
        // YENİ EKLENEN ANİMASYON ALANI
        description:
          "Hızlı Sıralama'nın pivot seçimi ve bölümleme adımlarını görselleştirir. Elemanların pivota göre nasıl yer değiştirdiğini ve alt dizilerin nasıl oluştuğunu gösterir.",
        url: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Quicksort-example.gif", // Örnek GIF linki
      },
    },
  },
  {
    path: "dijkstra",
    title: "Dijkstra Algoritması",
    summary:
      "Ağırlıklı grafiklerde, belirli bir başlangıç düğümünden diğer tüm düğümlere olan en kısa yolları hesaplayan; her adımda en düşük maliyetli seçimi yapan açgözlü (greedy) prensibe dayalı temel yol bulma algoritmasıdır.",
    detail: {
      content:
        "Dijkstra Algoritması, ağırlıklı bir grafikte başlangıç düğümünden hareketle, her adımda henüz ziyaret edilmemiş düğümler arasından mevcut en kısa geçici mesafeye sahip olanı seçerek ilerleyen, açgözlü (greedy) bir en kısa yol algoritmasıdır. Uygulamada genellikle bir öncelik kuyruğu (priority queue) kullanılarak verimlilik artırılır. Algoritma, tüm kenar ağırlıklarının negatif olmadığı varsayımına dayanır; negatif ağırlıklı kenarların bulunduğu grafiklerde doğru sonuç üretmez.",
      timeComplexity: {
        standard: "O(V²)",
        priorityQueue: "O((V+E) log V)",
      },
      advantages: ["En kısa yolu garanti eder (negatif kenar yoksa)"],
      disadvantages: [
        "Negatif ağırlıklı kenarlarda çalışmaz",
        "Tek kaynaklıdır",
      ],
      codeExample: "// ... Dijkstra's implementation logic ...",
      video: {
        title: "Dijkstra's Algorithm explained (CS Dojo)",
        url: "https://www.youtube.com/embed/SFiM8QV_VsY",
      },
      category: ["Graf", "En Kısa Yol", "Açgözlü"],
      animation: {
        // YENİ EKLENEN ANİMASYON ALANI
        description:
          "Dijkstra algoritmasının bir grafikte en kısa yolu nasıl bulduğunu adım adım görselleştirir. Düğüm mesafelerinin nasıl güncellendiğini ve ziyaret edilen düğümleri gösterir.",
        url: "https://upload.wikimedia.org/wikipedia/commons/5/52/Dijkstra_Animation.gif", // Örnek GIF linki
      },
    },
  },
  {
    path: "merge-sort",
    title: "Birleştirmeli Sıralama (Merge Sort)",
    summary:
      "Veri kümesini daha küçük parçalara ayırarak sıralayan ve bu parçaları düzenli biçimde birleştiren; her durumda O(n log n) zaman karmaşıklığını garanti eden, kararlı (stable) ve karşılaştırma tabanlı bir sıralama algoritmasıdır.",
    detail: {
      content:
        "Merge Sort, sıralanacak diziyi tekrar tekrar iki alt parçaya ayıran (Divide) ve her bir alt parçayı sıraladıktan sonra bu parçaları düzenli biçimde birleştirerek (Merge) nihai sıralı diziyi oluşturan, Böl ve Yönet (Divide and Conquer) yaklaşımına dayalı bir sıralama algoritmasıdır. Tüm durumlarda O(n log n) zaman karmaşıklığını garanti etmesine karşın, ek yardımcı bellek (auxiliary space) gereksinimi nedeniyle bellek kullanımının kritik olduğu senaryolarda dezavantaj oluşturabilir.",
      timeComplexity: {
        bestCase: "O(n log n)",
        average: "O(n log n)",
        worstCase: "O(n log n)",
        space: "O(n)",
      },
      advantages: [
        "Kararlı (Stable)",
        "En kötü durumda bile hızlı",
        "Paralel programlamaya uygun",
      ],
      disadvantages: ["O(n) ek bellek kullanımı"],
      codeExample: `
function mergeSort(arr) {
    if (arr.length <= 1) { return arr; }
    // ... division and merge logic ...
}
      `,
      video: {
        title: "Merge Sort Visualization (AlgoExpert)",
        url: "https://www.youtube.com/embed/XaqR3G_NVoo",
      },
      category: ["Sıralama", "Böl ve Yönet", "Kararlı"],
      animation: {
        // YENİ EKLENEN ANİMASYON ALANI
        description:
          "Birleştirmeli Sıralama'nın diziyi bölme ve sıralı alt dizileri birleştirme aşamalarını gösterir.",
        url: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Merge_sort_algorithm_animation.gif", // Örnek GIF linki
      },
    },
  },
  {
    path: "bfs",
    title: "Genişlik Öncelikli Arama (BFS)",
    summary:
      "Bir graf veya ağaç yapısında başlangıç düğümünden hareketle, düğümleri seviye seviye (katmanlar halinde) ziyaret eden; en yakın düğümleri önce keşfederek sistematik ve deterministik bir dolaşım sağlayan temel arama algoritmasıdır.",
    detail: {
      content:
        "BFS (Genişlik Öncelikli Arama), düğümleri keşfetme sürecinde Kuyruk (Queue) veri yapısını kullanarak, başlangıç düğümüne en yakın komşulardan başlayıp seviye seviye ilerleyen bir arama algoritmasıdır. Bu yaklaşım sayesinde BFS, kenar ağırlıklarının eşit kabul edildiği ağırlıksız grafiklerde, kaynak düğümden diğer tüm düğümlere olan en kısa yolların bulunmasında etkili ve güvenilir bir yöntem sunar.",
      timeComplexity: {
        adjacencyList: "$O(V+E)$",
        adjacencyMatrix: "$O(V^2)$",
      },
      advantages: [
        "Ağırlıksız grafiklerde en kısa yolu bulur",
        "Tüm komşuları ziyaret eder",
      ],
      disadvantages: ["Büyük grafiklerde çok fazla bellek kullanabilir"],
      codeExample: `
function bfs(graph, startNode) {
    const queue = [startNode];
    const visited = new Set();
    // ... loop logic ...
}
      `,
      video: {
        title: "Breadth-First Search (BFS) Algorithm (MyCodeSchool)",
        url: "https://www.youtube.com/embed/pcKY4hjJowk",
      },
      category: ["Graf", "Arama", "Kuyruk (Queue) tabanlı"],
      animation: {
        // YENİ EKLENEN ANİMASYON ALANI
        description:
          "Genişlik Öncelikli Arama'nın bir grafikte düğümleri seviye seviye nasıl ziyaret ettiğini ve bir kuyruk kullanarak nasıl ilerlediğini gösterir.",
        url: "https://upload.wikimedia.org/wikipedia/commons/4/46/Breadth-First-Search-Algorithm.gif", // Örnek GIF linki
      },
    },
  },
  {
    path: "binary-search",
    title: "İkili Arama (Binary Search)",
    summary:
      "Yalnızca sıralı veri kümelerinde uygulanabilen; arama aralığını her adımda ikiye bölerek hedef elemana logaritmik sürede ulaşmayı sağlayan, karşılaştırma tabanlı ve son derece verimli bir arama algoritmasıdır.",
    detail: {
      content:
        "Binary Search (İkili Arama), sıralı bir dizinin orta elemanını karşılaştırma noktası olarak seçer ve aranan değerin bu elemandan küçük ya da büyük olmasına göre arama uzayını sol veya sağ alt yarıya indirger. Bu işlemi yinelemeli veya özyinelemeli biçimde sürdürerek arama alanını her adımda logaritmik olarak daraltır ve hedef elemana son derece verimli bir şekilde ulaşır.",
      timeComplexity: {
        bestCase: "O(1)",
        average: "O(log n)",
        worstCase: "O(log n)",
      },
      advantages: ["Çok hızlı (O(log n))"],
      disadvantages: ["Dizinin önceden sıralı olması gerekir"],
      codeExample: `
function binarySearch(arr, target) {
    let low = 0;
    let high = arr.length - 1;
    // ... comparison logic ...
}
      `,
      video: {
        title: "Binary Search: Algorithm (Colt Steele)",
        url: "https://www.youtube.com/embed/fT5WnIRR_Ww",
      },
      category: ["Arama", "Hızlı"],
      animation: {
        // YENİ EKLENEN ANİMASYON ALANI
        description:
          "İkili Arama'nın sıralı bir dizide arama aralığını sürekli yarıya indirerek hedef elemanı nasıl bulduğunu adım adım gösterir.",
        url: "https://upload.wikimedia.org/wikipedia/commons/8/83/Binary_search_animation.gif", // Örnek GIF linki
      },
    },
  },
  {
    path: "dfs",
    title: "Derinlik Öncelikli Arama (DFS)",
    summary:
      "Bir graf veya ağaç yapısında başlangıç düğümünden itibaren, her dal üzerinde mümkün olan en derin noktaya kadar ilerleyip geri izleme (backtracking) yaparak tüm düğümleri sistematik biçimde dolaşan temel arama algoritmasıdır.",
    detail: {
      content:
        "Derinlik Öncelikli Arama (Depth-First Search – DFS), yığın (Stack) veri yapısı veya özyinelemeli (recursive) çağrılar kullanılarak uygulanan temel bir arama algoritmasıdır. Bu algoritma, grafik ve ağaç veri yapılarında yer alan düğümlerin derinlemesine ve sistematik biçimde ziyaret edilmesini sağlar.",

      timeComplexity: {
        adjacencyList: "$O(V+E)$",
        adjacencyMatrix: "$O(V^2)$",
      },
      advantages: [
        "Bellek kullanımı BFS'e göre daha azdır (derin yapılarda)",
        "Döngü bulmak kolaydır",
      ],
      disadvantages: ["En kısa yolu bulmayı garanti etmez"],
      codeExample: `
function dfs(graph, node, visited) {
    visited.add(node);
    // ... process node and recurse ...
}
      `,
      video: {
        title: "Depth First Search Algorithm (freeCodeCamp)",
        url: "https://www.youtube.com/embed/szXPOY1e_L8",
      },
      category: ["Graf", "Arama", "Yığın (Stack) tabanlı"],
      animation: {
        // YENİ EKLENEN ANİMASYON ALANI
        description:
          "Derinlik Öncelikli Arama'nın bir grafikte veya ağaçta düğümleri derinlemesine nasıl ziyaret ettiğini ve geri izleme adımlarını görselleştirir.",
        url: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Depth-First-Search.gif", // Örnek GIF linki
      },
    },
  },
  {
    path: "bubble-sort",
    title: "Kabarcık Sıralaması (Bubble Sort)",
    summary:
      "Dizi üzerinde ardışık geçişler yaparak bitişik elemanları karşılaştıran ve yanlış sıradaki elemanları yer değiştirerek büyük değerleri adım adım sona taşıyan; uygulanması kolay ancak büyük veri kümelerinde verimsiz kalan temel bir sıralama algoritmasıdır.",
    detail: {
      content:
        "Öğretici ve kavramsal olarak anlaşılması kolay olmasına karşın, verimsiz zaman karmaşıklığı nedeniyle pratik uygulamalarda sınırlı ölçüde tercih edilmektedir. Algoritmanın temel çalışma prensibi, her yinelemede en büyük elemanın karşılaştırmalar yoluyla listenin sonuna doğru kademeli olarak taşınmasına dayanır.",
      timeComplexity: {
        bestCase: "O(n)",
        average: "O(n^2)",
        worstCase: "O(n^2)",
        space: "O(1)",
      },
      advantages: [
        "Uygulaması çok kolaydır",
        "Kararlı (Stable) bir algoritmadır",
      ],
      disadvantages: [
        "Çok yavaştır",
        "Büyük veri kümeleri için uygun değildir",
      ],
      codeExample: `
function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        // ... swap logic ...
    }
}
      `,
      video: {
        title: "Bubble Sort Algorithm Explained (Visually)",
        url: "https://www.youtube.com/embed/nmhjrI-aW5o",
      },
      category: ["Sıralama", "Basit", "Yerinde"],
      animation: {
        // YENİ EKLENEN ANİMASYON ALANI
        description:
          "Kabarcık Sıralaması'nın dizideki elemanları nasıl karşılaştırıp yer değiştirerek en büyük elemanları sona doğru 'kabarcık gibi' yükselttiğini gösterir.",
        url: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Bubble-sort-example-300px.gif", // Örnek GIF linki
      },
    },
  },
];
