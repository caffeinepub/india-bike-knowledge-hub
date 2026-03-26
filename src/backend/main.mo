import Map "mo:core/Map";
import Order "mo:core/Order";
import Text "mo:core/Text";
import List "mo:core/List";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  // Types
  type Bike = {
    id : Text;
    name : Text;
    brand : Text;
    category : Text;
    bikeType : Text;
    priceMin : Nat;
    priceMax : Nat;
    engineCC : Nat;
    power : Text;
    mileage : Text;
    featured : Bool;
    description : Text;
  };

  type KnowledgeArticle = {
    id : Text;
    title : Text;
    category : Text;
    summary : Text;
    content : Text;
  };

  type NewsItem = {
    id : Text;
    title : Text;
    publishDate : Text;
    summary : Text;
    content : Text;
  };

  module NewsItem {
    public func compareByDate(news1 : NewsItem, news2 : NewsItem) : Order.Order {
      Text.compare(news2.publishDate, news1.publishDate);
    };
  };

  // Storage
  let bikeStore = Map.empty<Text, Bike>();
  let articleStore = Map.empty<Text, KnowledgeArticle>();
  let newsStore = Map.empty<Text, NewsItem>();

  // Seed bikes
  let seedBikes : [Bike] = [
    { id = "hero-splendor"; name = "Hero Splendor"; brand = "Hero"; category = "motorcycle"; bikeType = "commuter"; priceMin = 60000; priceMax = 70000; engineCC = 97; power = "8.02 PS"; mileage = "70 kmpl"; featured = true; description = "India's most popular commuter motorcycle known for reliability and mileage." },
    { id = "honda-activa"; name = "Honda Activa"; brand = "Honda"; category = "scooter"; bikeType = "commuter"; priceMin = 65000; priceMax = 75000; engineCC = 109; power = "7.7 PS"; mileage = "60 kmpl"; featured = true; description = "India's best-selling automatic scooter, known for practicality and reliability." },
    { id = "bajaj-pulsar"; name = "Bajaj Pulsar 150"; brand = "Bajaj"; category = "motorcycle"; bikeType = "commuter"; priceMin = 90000; priceMax = 105000; engineCC = 149; power = "13.8 PS"; mileage = "65 kmpl"; featured = false; description = "Popular among youth for sporty design and performance." },
    { id = "tvs-jupiter"; name = "TVS Jupiter"; brand = "TVS"; category = "scooter"; bikeType = "commuter"; priceMin = 64000; priceMax = 77000; engineCC = 109; power = "7.8 PS"; mileage = "62 kmpl"; featured = false; description = "Known for superior ride quality and value-for-money features." },
    { id = "yamaha-fzs"; name = "Yamaha FZ-S"; brand = "Yamaha"; category = "motorcycle"; bikeType = "sports"; priceMin = 105000; priceMax = 120000; engineCC = 149; power = "12.4 PS"; mileage = "55 kmpl"; featured = true; description = "Stylish street bike with strong performance and Yamaha reliability." },
    { id = "re-classic"; name = "Royal Enfield Classic 350"; brand = "Royal Enfield"; category = "motorcycle"; bikeType = "cruiser"; priceMin = 180000; priceMax = 210000; engineCC = 349; power = "20.2 PS"; mileage = "40 kmpl"; featured = false; description = "Iconic motorcycle known for its retro design and thumping engine." },
    { id = "ktm-rc200"; name = "KTM RC 200"; brand = "KTM"; category = "motorcycle"; bikeType = "sports"; priceMin = 200000; priceMax = 210000; engineCC = 199; power = "25 PS"; mileage = "35 kmpl"; featured = false; description = "Fully-faired 200cc superbike for racing enthusiasts." },
    { id = "ola-s1"; name = "Ola S1"; brand = "Ola Electric"; category = "electric"; bikeType = "scooter"; priceMin = 85000; priceMax = 110000; engineCC = 0; power = "8.5 kW"; mileage = "121 km range"; featured = false; description = "Revolutionary electric scooter with advanced connected features." },
    { id = "tvs-ntorq"; name = "TVS Ntorq 125"; brand = "TVS"; category = "scooter"; bikeType = "commuter"; priceMin = 75000; priceMax = 90000; engineCC = 124; power = "9.4 PS"; mileage = "50 kmpl"; featured = true; description = "Sporty scooter with Bluetooth connectivity and active performance." },
    { id = "hero-pleasure"; name = "Hero Pleasure Plus"; brand = "Hero"; category = "scooter"; bikeType = "commuter"; priceMin = 63000; priceMax = 73000; engineCC = 110; power = "8.1 PS"; mileage = "60 kmpl"; featured = false; description = "Lightweight scooter preferred by women riders in India." },
    { id = "bajaj-platina"; name = "Bajaj Platina 100"; brand = "Bajaj"; category = "motorcycle"; bikeType = "commuter"; priceMin = 58000; priceMax = 65000; engineCC = 102; power = "7.9 PS"; mileage = "75 kmpl"; featured = false; description = "Affordable mileage motorcycle with electric start." },
    { id = "honda-shine"; name = "Honda Shine"; brand = "Honda"; category = "motorcycle"; bikeType = "commuter"; priceMin = 72000; priceMax = 82000; engineCC = 124; power = "10.59 PS"; mileage = "65 kmpl"; featured = false; description = "Popular 125cc commuter with best-in-class mileage." },
    { id = "ather-450x"; name = "Ather 450X"; brand = "Ather"; category = "electric"; bikeType = "scooter"; priceMin = 125000; priceMax = 145000; engineCC = 0; power = "8.2 kW"; mileage = "116 km range"; featured = false; description = "High-performance connected electric scooter with touch display." },
    { id = "bajaj-chetak"; name = "Bajaj Chetak Electric"; brand = "Bajaj"; category = "electric"; bikeType = "scooter"; priceMin = 100000; priceMax = 120000; engineCC = 0; power = "4 kW"; mileage = "95 km range"; featured = false; description = "Classic design meets electric convenience and zero emissions." },
    { id = "tvs-apache"; name = "TVS Apache RTR 160"; brand = "TVS"; category = "motorcycle"; bikeType = "sports"; priceMin = 100000; priceMax = 110000; engineCC = 159; power = "15.5 PS"; mileage = "48 kmpl"; featured = true; description = "Sports-commuter, known for acceleration and handling." },
    { id = "yamaha-rayzr"; name = "Yamaha Ray ZR"; brand = "Yamaha"; category = "scooter"; bikeType = "commuter"; priceMin = 75000; priceMax = 85000; engineCC = 125; power = "8.2 PS"; mileage = "58 kmpl"; featured = false; description = "Lightweight and fuel-efficient for urban riders." },
    { id = "hero-passion"; name = "Hero Passion Pro"; brand = "Hero"; category = "motorcycle"; bikeType = "commuter"; priceMin = 68000; priceMax = 74000; engineCC = 113; power = "9.02 PS"; mileage = "69 kmpl"; featured = false; description = "Stylish mileage motorcycle with compelling features." },
    { id = "tvs-xl100"; name = "TVS XL 100"; brand = "TVS"; category = "moped"; bikeType = "commuter"; priceMin = 45000; priceMax = 55000; engineCC = 99; power = "4.3 PS"; mileage = "65 kmpl"; featured = false; description = "India's only remaining moped, known for rugged practicality." },
    { id = "ktm-duke"; name = "KTM Duke 200"; brand = "KTM"; category = "motorcycle"; bikeType = "sports"; priceMin = 180000; priceMax = 205000; engineCC = 199; power = "25 PS"; mileage = "33 kmpl"; featured = false; description = "Naked sports bike, loved by enthusiasts for raw power." },
    { id = "re-hunter"; name = "Royal Enfield Hunter 350"; brand = "Royal Enfield"; category = "motorcycle"; bikeType = "cruiser"; priceMin = 150000; priceMax = 170000; engineCC = 349; power = "20.2 PS"; mileage = "36 kmpl"; featured = false; description = "Retro-roadster focused on urban comfort and value." },
    { id = "honda-dio"; name = "Honda Dio"; brand = "Honda"; category = "scooter"; bikeType = "commuter"; priceMin = 66000; priceMax = 75000; engineCC = 109; power = "7.7 PS"; mileage = "60 kmpl"; featured = false; description = "Sporty scooter popular among young users." },
  ];

  for (bike in seedBikes.values()) {
    bikeStore.add(bike.id, bike);
  };

  let seedArticles : [KnowledgeArticle] = [
    { id = "bike-maintenence-guide"; title = "Bike Maintenance Guide"; category = "maintenance"; summary = "Tips for keeping your bike in top condition."; content = "Regular maintenance tips like timely servicing, chain lubrication, tire pressure checks..." },
    { id = "safety-tips"; title = "Two-Wheeler Safety Tips"; category = "safety"; summary = "How to ride safely on Indian roads."; content = "Always wear a helmet, follow traffic rules, avoid over-speeding, check blind spots, use indicators..." },
    { id = "bike-vs-scooter"; title = "Bike vs Scooter: Which is Better?"; category = "comparison"; summary = "Comparison of bikes and scooters for different users."; content = "Bikes have better performance and are meant for long distance rides. Scooters are easy to handle and suitable for city rides..." },
    { id = "top-10-commuters"; title = "Top 10 Commuter Bikes in India"; category = "ranking"; summary = "List of best commuter bikes for city riding."; content = "Hero Splendor, Bajaj Platina, Honda Shine, TVS Star City Plus, Yamaha Saluto..." },
    { id = "electric-bike-benefits"; title = "Electric Bikes: The Future of Mobility"; category = "electric"; summary = "Benefits of switching to electric two-wheelers."; content = "Lower running costs, zero emissions, government subsidies, instant torque and hassle-free maintenance are some major benefits of using electric bikes..." },
    { id = "buying-guide"; title = "Two-Wheeler Buying Guide"; category = "guide"; summary = "What to look for when buying a new bike or scooter."; content = "Check engine capacity, mileage, maintenance costs, resale value, after sales service..." },
    { id = "cash-vs-emi"; title = "Should You Buy Bike on Cash or EMI?"; category = "finance"; summary = "Pros and cons of cash and loan purchase."; content = "Buying on cash saves interest but EMI allows better money management. Calculate loan interest before purchasing on EMI..." },
    { id = "tyre-maintenance"; title = "Tyre Maintenance Tips"; category = "maintenance"; summary = "Tips for maintaining and increasing the lifespan of your bike tyres."; content = "Keep tyre pressure in check, do wheel alignment, avoid sudden braking, replace when worn out..." },
  ];

  for (article in seedArticles.values()) {
    articleStore.add(article.id, article);
  };

  let seedNews : [NewsItem] = [
    { id = "ola-electric-launch"; title = "Ola Electric Launches New Scooter"; publishDate = "2024-06-01"; summary = "Ola introduced its latest electric scooter model featuring an extended 180-km range and full touchscreen display."; content = "Ola Electric has launched their new S1 Pro variant with a long-range battery pack and advanced software integration." },
    { id = "fuel-price-hike"; title = "Fuel Prices Hiked by Rs. 2/L"; publishDate = "2024-05-25"; summary = "Petrol and diesel prices have been increased by Rs. 2 per liter, affecting two-wheeler expenses."; content = "The recent surge in fuel prices is likely to increase commuting costs for two-wheeler users." },
    { id = "tvs-ntorq-connect"; title = "TVS Ntorq Launched with Bluetooth Connectivity"; publishDate = "2024-05-15"; summary = "TVS Motor Company has launched a new variant of Ntorq 125 featuring Bluetooth smartphone connectivity."; content = "The new TVS Ntorq XT comes with SmartXonnect connectivity, allowing riders to pair their smartphones." },
    { id = "hero-sales-leader"; title = "Hero MotoCorp Tops Sales Charts"; publishDate = "2024-05-08"; summary = "Hero MotoCorp becomes India's largest two-wheeler manufacturer for 2024."; content = "With aggressive pricing, finance offers, and a wide dealer network, Hero continues to dominate the Indian two-wheeler market." },
    { id = "road-safety-rules"; title = "New Road Safety Rules Implemented"; publishDate = "2024-04-30"; summary = "The Indian government has implemented new road safety rules for two-wheeler riders."; content = "Under new rules, wearing helmets is mandatory for both rider and pillion. Heavy fines to be imposed for violations." },
    { id = "royal-enfield-trip"; title = "4000 Bikers Set Out for Royal Enfield Himalayan Ride"; publishDate = "2024-04-22"; summary = "Over 4000 Royal Enfield riders from across India embark on annual Himalayan ride to Leh-Ladakh."; content = "This is the largest batch ever for the Royal Enfield Himalayan Odyssey. Riders will cover over 2000 km in harsh conditions." },
  ];

  for (newsItem in seedNews.values()) {
    newsStore.add(newsItem.id, newsItem);
  };

  // Bike queries
  public query ({ caller }) func getBikes(brand : ?Text, category : ?Text, minPrice : ?Nat, maxPrice : ?Nat) : async [Bike] {
    bikeStore.values().toArray().filter(func(bike) { filterBike(bike, brand, category, minPrice, maxPrice) });
  };

  func filterBike(bike : Bike, brand : ?Text, category : ?Text, minPrice : ?Nat, maxPrice : ?Nat) : Bool {
    switch (brand) {
      case (null) {};
      case (?b) { if (bike.brand != b) { return false } };
    };
    switch (category) {
      case (null) {};
      case (?c) { if (bike.category != c) { return false } };
    };
    switch (minPrice) {
      case (null) {};
      case (?minP) { if (bike.priceMax < minP) { return false } };
    };
    switch (maxPrice) {
      case (null) {};
      case (?maxP) { if (bike.priceMin > maxP) { return false } };
    };
    true;
  };

  public query ({ caller }) func getFeaturedBikes() : async [Bike] {
    bikeStore.values().toArray().filter(func(bike) { bike.featured });
  };

  public query ({ caller }) func getBikeById(id : Text) : async ?Bike {
    bikeStore.get(id);
  };

  public query ({ caller }) func getBikesByIds(ids : [Text]) : async [Bike] {
    ids.map(func(id) { bikeStore.get(id) }).filterMap(func(bike) { bike });
  };

  public query ({ caller }) func getBrands() : async [Text] {
    let brands = List.empty<Text>();
    for (bike in bikeStore.values()) {
      if (not brands.any(func(b) { b == bike.brand })) {
        brands.add(bike.brand);
      };
    };
    brands.toArray().sort();
  };

  // Article queries
  public query ({ caller }) func getArticles(category : ?Text) : async [KnowledgeArticle] {
    articleStore.values().toArray().filter(func(article) { filterArticle(article, category) });
  };

  func filterArticle(article : KnowledgeArticle, category : ?Text) : Bool {
    switch (category) {
      case (null) { true };
      case (?c) { article.category == c };
    };
  };

  public query ({ caller }) func getArticleById(id : Text) : async ?KnowledgeArticle {
    articleStore.get(id);
  };

  // News queries
  public query ({ caller }) func getNews(limit : ?Nat) : async [NewsItem] {
    let sortedNews = newsStore.values().toArray().sort(NewsItem.compareByDate);
    switch (limit) {
      case (null) { sortedNews };
      case (?l) {
        if (l >= sortedNews.size()) { return sortedNews };
        sortedNews.sliceToArray(0, l);
      };
    };
  };

  public shared ({ caller }) func initialize() : async () {
    // Already seeded at startup — no-op
  };
};
