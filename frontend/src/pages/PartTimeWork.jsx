import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const countryCities = {
  UK: ["London", "Manchester", "Birmingham", "Edinburgh"],
  USA: ["New York", "Boston", "Chicago", "Los Angeles"],
  Australia: ["Melbourne", "Sydney", "Brisbane", "Perth"],
  Canada: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
};

// Every city has four job types.
const cityJobTypes = {
  UK: {
    London: ["Barista", "Retail Assistant", "Restaurant Server", "Library Assistant"],
    Manchester: ["Barista", "Campus Ambassador", "Social Media Assistant", "Retail Assistant"],
    Birmingham: ["Restaurant Server", "Library Assistant", "Barista", "Campus Ambassador"],
    Edinburgh: ["Social Media Assistant", "Retail Assistant", "Library Assistant", "Restaurant Server"],
  },
  USA: {
    "New York": ["Barista", "Retail Assistant", "Social Media Assistant", "Campus Ambassador"],
    Boston: ["Library Assistant", "Barista", "Restaurant Server", "Campus Ambassador"],
    Chicago: ["Retail Assistant", "Restaurant Server", "Library Assistant", "Social Media Assistant"],
    "Los Angeles": ["Social Media Assistant", "Barista", "Campus Ambassador", "Retail Assistant"],
  },
  Australia: {
    Melbourne: ["Barista", "Retail Assistant", "Campus Ambassador", "Library Assistant"],
    Sydney: ["Restaurant Server", "Social Media Assistant", "Barista", "Retail Assistant"],
    Brisbane: ["Library Assistant", "Campus Ambassador", "Restaurant Server", "Barista"],
    Perth: ["Retail Assistant", "Social Media Assistant", "Library Assistant", "Restaurant Server"],
  },
  Canada: {
    Toronto: ["Barista", "Retail Assistant", "Restaurant Server", "Campus Ambassador"],
    Vancouver: ["Social Media Assistant", "Barista", "Library Assistant", "Retail Assistant"],
    Montreal: ["Restaurant Server", "Campus Ambassador", "Barista", "Social Media Assistant"],
    Ottawa: ["Library Assistant", "Retail Assistant", "Campus Ambassador", "Restaurant Server"],
  },
};

const payByCountry = {
  UK: "£11.44–£14/hour",
  USA: "$16–$22/hour",
  Australia: "A$25–$32/hour",
  Canada: "C$17–$23/hour",
};

const workGuide = {
  UK: "Check your visa conditions and term-time work-hour limits before accepting a role.",
  USA: "International students should confirm work authorisation with their school’s international-student office.",
  Australia: "Check your visa work conditions and ensure you receive the correct award rate and payslips.",
  Canada: "Confirm that your study permit allows this work and review provincial employment standards.",
};

// Add your individual image links here.
// Key format: Country-City-JobType-Number
const jobImageLinks = {
  "UK-London-Barista-1": "https://images.unsplash.com/photo-1619860703338-9c70a1af6a63?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-London-Barista-2": "https://plus.unsplash.com/premium_photo-1674931348749-d22ce850b4cb?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-London-Barista-3": "https://images.unsplash.com/photo-1595475038699-283c9aa41e09?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-London-Barista-4": "https://images.unsplash.com/photo-1551462577-9aaf3ff5d927?q=80&w=1752&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "UK-London-RetailAssistant-1":"https://images.pexels.com/photos/36730430/pexels-photo-36730430.jpeg",
  "UK-London-RetailAssistant-2":"https://images.pexels.com/photos/8387129/pexels-photo-8387129.jpeg",
  "UK-London-RetailAssistant-3":"https://images.pexels.com/photos/7667454/pexels-photo-7667454.jpeg",
  "UK-London-RetailAssistant-4":"https://images.pexels.com/photos/20157487/pexels-photo-20157487.jpeg",

  "UK-London-RestaurantServer-1":"https://images.pexels.com/photos/3951651/pexels-photo-3951651.jpeg",
  "UK-London-RestaurantServer-2":"https://images.pexels.com/photos/8791023/pexels-photo-8791023.jpeg",
  "UK-London-RestaurantServer-3":"https://images.pexels.com/photos/37594404/pexels-photo-37594404.jpeg",
  "UK-London-RestaurantServer-4":"https://images.pexels.com/photos/13736139/pexels-photo-13736139.jpeg",

  "UK-London-LibraryAssistant-1":"https://plus.unsplash.com/premium_photo-1703701579680-3b4c2761aa47?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-London-LibraryAssistant-2":"https://plus.unsplash.com/premium_photo-1661905921900-a8b49e65feeb?q=80&w=1750&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-London-LibraryAssistant-3":"https://images.pexels.com/photos/9572511/pexels-photo-9572511.jpeg",
  "UK-London-LibraryAssistant-4":"https://images.pexels.com/photos/4855327/pexels-photo-4855327.jpeg",


  "UK-Manchester-Barista-1": "https://images.pexels.com/photos/2159065/pexels-photo-2159065.jpeg",
  "UK-Manchester-Barista-2": "https://images.pexels.com/photos/8936890/pexels-photo-8936890.jpeg",
  "UK-Manchester-Barista-3": "https://images.pexels.com/photos/6829469/pexels-photo-6829469.jpeg",
  "UK-Manchester-Barista-4": "https://images.pexels.com/photos/19933490/pexels-photo-19933490.jpeg",

  "UK-Manchester-CampusAmbassador-1":"https://images.unsplash.com/photo-1662148965079-7fbb45160973?q=80&w=1416&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-Manchester-CampusAmbassador-2":"https://plus.unsplash.com/premium_photo-1691699251517-421d2f87ffc7?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-Manchester-CampusAmbassador-3":"https://images.unsplash.com/photo-1542868727-2666cd25399c?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "UK-Manchester-CampusAmbassador-4":"https://images.unsplash.com/photo-1779899004113-94606876a7a5?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "UK-Manchester-SocialMediaAssistant-1":"https://images.pexels.com/photos/4549413/pexels-photo-4549413.jpeg",  
  "UK-Manchester-SocialMediaAssistant-2":"https://images.pexels.com/photos/4126739/pexels-photo-4126739.jpeg",  
  "UK-Manchester-SocialMediaAssistant-3":"https://images.pexels.com/photos/4549414/pexels-photo-4549414.jpeg",  
  "UK-Manchester-SocialMediaAssistant-4":"https://images.pexels.com/photos/15555796/pexels-photo-15555796.jpeg",  

   "UK-Manchester-RetailAssistant-1":"https://images.unsplash.com/photo-1787209516537-a8e66a1b4360?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   "UK-Manchester-RetailAssistant-2":"https://plus.unsplash.com/premium_photo-1661491915266-71519cadf636?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   "UK-Manchester-RetailAssistant-3":"https://plus.unsplash.com/premium_photo-1681489898268-782b0ed8f657?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
   "UK-Manchester-RetailAssistant-4":"https://plus.unsplash.com/premium_photo-1663054242639-a6148f788625?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

   "UK-Birmingham-RestaurantServer-1":"https://pixabay.com/images/download/u_7cua84gu77-brunch-10202949_1920.jpg",
   "UK-Birmingham-RestaurantServer-2":"https://images.pexels.com/photos/31752127/pexels-photo-31752127.jpeg",
   "UK-Birmingham-RestaurantServer-3":"https://images.pexels.com/photos/4349785/pexels-photo-4349785.jpeg",
   "UK-Birmingham-RestaurantServer-4":"https://images.pexels.com/photos/28945116/pexels-photo-28945116.jpeg",

   "UK-Birmingham-LibraryAssistant-1":"https://images.pexels.com/photos/6981095/pexels-photo-6981095.jpeg",
   "UK-Birmingham-LibraryAssistant-2":"https://images.pexels.com/photos/7983549/pexels-photo-7983549.jpeg",
   "UK-Birmingham-LibraryAssistant-3":"https://images.pexels.com/photos/4865730/pexels-photo-4865730.jpeg",
   "UK-Birmingham-LibraryAssistant-4":"https://images.pexels.com/photos/11472196/pexels-photo-11472196.jpeg",
  
   "UK-Birmingham-Barista-1":"https://images.pexels.com/photos/31083445/pexels-photo-31083445.jpeg",
   "UK-Birmingham-Barista-2":"https://images.pexels.com/photos/19373865/pexels-photo-19373865.jpeg",
   "UK-Birmingham-Barista-3":"https://images.pexels.com/photos/14451411/pexels-photo-14451411.jpeg",
   "UK-Birmingham-Barista-4":"https://images.pexels.com/photos/20344562/pexels-photo-20344562.jpeg",

   "UK-Birmingham-CampusAmbassador-1":"https://images.pexels.com/photos/29582130/pexels-photo-29582130.jpeg",
   "UK-Birmingham-CampusAmbassador-2":"https://images.pexels.com/photos/17511901/pexels-photo-17511901.jpeg",
   "UK-Birmingham-CampusAmbassador-3":"https://images.pexels.com/photos/7683745/pexels-photo-7683745.jpeg",
   "UK-Birmingham-CampusAmbassador-4":"https://images.pexels.com/photos/698514/pexels-photo-698514.jpeg",

   "UK-Edinburgh-SocialMediaAssistant-1":"https://images.pexels.com/photos/17609308/pexels-photo-17609308.jpeg",
   "UK-Edinburgh-SocialMediaAssistant-2":"https://images.pexels.com/photos/15635401/pexels-photo-15635401.jpeg",
   "UK-Edinburgh-SocialMediaAssistant-3":"https://images.pexels.com/photos/17604736/pexels-photo-17604736.jpeg",
   "UK-Edinburgh-SocialMediaAssistant-4":"https://images.pexels.com/photos/15635239/pexels-photo-15635239.jpeg",

   "UK-Edinburgh-RetailAssistant-1":"https://images.pexels.com/photos/5418891/pexels-photo-5418891.jpeg",
   "UK-Edinburgh-RetailAssistant-2":"https://images.pexels.com/photos/7679784/pexels-photo-7679784.jpeg",
   "UK-Edinburgh-RetailAssistant-3":"https://images.pexels.com/photos/8422717/pexels-photo-8422717.jpeg",
   "UK-Edinburgh-RetailAssistant-4":"https://images.pexels.com/photos/6925810/pexels-photo-6925810.jpeg",

   "UK-Edinburgh-LibraryAssistant-1":"https://images.pexels.com/photos/8199603/pexels-photo-8199603.jpeg",
   "UK-Edinburgh-LibraryAssistant-2":"https://images.pexels.com/photos/6609364/pexels-photo-6609364.jpeg",
   "UK-Edinburgh-LibraryAssistant-3":"https://images.pexels.com/photos/12851697/pexels-photo-12851697.jpeg",
   "UK-Edinburgh-LibraryAssistant-4":"https://images.pexels.com/photos/7912969/pexels-photo-7912969.jpeg",

   "UK-Edinburgh-RestaurantServer-1":"https://images.pexels.com/photos/6223189/pexels-photo-6223189.jpeg",
   "UK-Edinburgh-RestaurantServer-2":"https://images.pexels.com/photos/30403324/pexels-photo-30403324.jpeg",
   "UK-Edinburgh-RestaurantServer-3":"https://images.pexels.com/photos/6817136/pexels-photo-6817136.jpeg",
   "UK-Edinburgh-RestaurantServer-4":"https://images.pexels.com/photos/4921256/pexels-photo-4921256.jpeg",

  "USA-New York-Barista-1": "https://images.pexels.com/photos/15517018/pexels-photo-15517018.jpeg",
  "USA-New York-Barista-2": "https://images.pexels.com/photos/15533806/pexels-photo-15533806.jpeg",
  "USA-New York-Barista-3": "https://images.pexels.com/photos/10439807/pexels-photo-10439807.jpeg",
  "USA-New York-Barista-4": "https://images.pexels.com/photos/6205655/pexels-photo-6205655.jpeg",

  "USA-New York-RetailAssistant-1": "https://images.pexels.com/photos/6116862/pexels-photo-6116862.jpeg",
  "USA-New York-RetailAssistant-2": "https://images.pexels.com/photos/8387133/pexels-photo-8387133.jpeg",
  "USA-New York-RetailAssistant-3": "https://images.pexels.com/photos/8422732/pexels-photo-8422732.jpeg",
  "USA-New York-RetailAssistant-4": "https://images.pexels.com/photos/35358950/pexels-photo-35358950.jpeg",

  "USA-New York-SocialMediaAssistant-1":"https://images.pexels.com/photos/8483975/pexels-photo-8483975.jpeg",
  "USA-New York-SocialMediaAssistant-2":"https://images.pexels.com/photos/37583490/pexels-photo-37583490.jpeg",
  "USA-New York-SocialMediaAssistant-3":"https://images.pexels.com/photos/17604736/pexels-photo-17604736.jpeg",
  "USA-New York-SocialMediaAssistant-4":"https://images.pexels.com/photos/32900867/pexels-photo-32900867.jpeg",

  "USA-New York-CampusAmbassador-1":"https://campuscommandos.com/wp-content/uploads/2023/10/top-campus-ambassador-programs.webp",
  "USA-New York-CampusAmbassador-2":"https://www.skillvertex.com/blog/wp-content/uploads/2023/05/1111.jpeg",
  "USA-New York-CampusAmbassador-3":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSier0ACWsUqXY3sL4-djqkWSArv3fTJTvr5UO6jn3WUq7Kpf-0XEUXBa8&s=10",
  "USA-New York-CampusAmbassador-4":"https://images.pexels.com/photos/27678024/pexels-photo-27678024.jpeg",

  "USA-Boston-LibraryAssistant-1":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlWmIJlWGxevybL-FasB3wYZ1_9jnQgqPSbW01FhADj0zEbnlVbNGOY-w&s=10",
  "USA-Boston-LibraryAssistant-2":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKXj-2GGSjaRQRQF8uAFRcwKqtb__9SNCgSxJ32l33CP6XTTmluaF2yKQ&s=10",
  "USA-Boston-LibraryAssistant-3":"https://www.ziprecruiter.com/svc/fotomat/public-ziprecruiter/cms/467993460LibraryAssistant.jpg=ws1280x960",
  "USA-Boston-LibraryAssistant-4":"https://www.coverletterninjas.com/wp-content/uploads/2021/09/library-assistant.jpg",

  "USA-Boston-Barista-1":"https://cdn.cpdonline.co.uk/wp-content/uploads/2023/03/28121308/Becoming-a-barista.jpg",
  "USA-Boston-Barista-2":"https://www.coffeeness.de/wp-content/uploads/2024/06/barista-job-passion-1024x683.jpg",
  "USA-Boston-Barista-3":"https://blogstudio.s3.theshoppad.net/coffeeheroau/d4459a5d44905ff2cf3c245e7a931675.jpg",
  "USA-Boston-Barista-4":"https://iihca.in/wp-content/uploads/2025/07/how-to-become-a-certified-barista-11-1024x682.jpg",

  "USA-Boston-RestaurantServer-1":"https://img.magnific.com/free-photo/we-serve-best-cakes_637285-7884.jpg?semt=ais_hybrid&w=740&q=80",
  "USA-Boston-RestaurantServer-2":"https://blog.typsy.com/hs-fs/hubfs/How%20to%20be%20a%20good%20server-%20Top%2010%20server%20etiquette%20tips_750x403.png?width=731&name=How%20to%20be%20a%20good%20server-%20Top%2010%20server%20etiquette%20tips_750x403.png",
  "USA-Boston-RestaurantServer-3":"https://www.touchbistro.com/wp-content/uploads/2021/09/restaurant-server-job-description-inset-1.jpg",
  "USA-Boston-RestaurantServer-4":"https://media.istockphoto.com/id/1146671798/photo/waiter-serving-group-of-female-friends-meeting-for-drinks-and-food-in-restaurant.jpg?s=612x612&w=0&k=20&c=GODgts41RQ4IJYnplQUnPhAbpynQ8H2Yo21aKIl4iZg=",

  "USA-Boston-CampusAmbassador-1":"https://campuscommandos.com/wp-content/uploads/2023/10/top-campus-ambassador-programs.webp",
  "USA-Boston-CampusAmbassador-2":"https://images.pexels.com/photos/27678024/pexels-photo-27678024.jpeg",
  "USA-Boston-CampusAmbassador-3":"https://www.skillvertex.com/blog/wp-content/uploads/2023/05/1111.jpeg",
  "USA-Boston-CampusAmbassador-4":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSier0ACWsUqXY3sL4-djqkWSArv3fTJTvr5UO6jn3WUq7Kpf-0XEUXBa8&s=10",

  "USA-Chicago-RetailAssistant-1":"https://media.graphassets.com/resize=fit:crop,width:1200,height:630/0WDqXQx2QIi9krcHV5k3",
  "USA-Chicago-RetailAssistant-2":"https://cdn.seeklearning.com.au/media/images/career-guide/module/retail-sales-associate.png",
  "USA-Chicago-RetailAssistant-3":"https://static.joblist.com/static/job-descriptions/retail-sales-associate.jpg",
  "USA-Chicago-RetailAssistant-4":"https://www.canwillaviation.com/wp-content/uploads/2023/11/sales-associate-1.jpg",

  "USA-Chicago-RestaurantServer-1":"https://images.pexels.com/photos/6466283/pexels-photo-6466283.jpeg",
  "USA-Chicago-RestaurantServer-2":"https://images.pexels.com/photos/6223189/pexels-photo-6223189.jpeg",
  "USA-Chicago-RestaurantServer-3":"https://images.pexels.com/photos/13736139/pexels-photo-13736139.jpeg",
  "USA-Chicago-RestaurantServer-4":"https://images.pexels.com/photos/30403324/pexels-photo-30403324.jpeg",

  "USA-Chicago-LibraryAssistant-1":"https://plus.unsplash.com/premium_photo-1664300897489-fd98eee64faf?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-Chicago-LibraryAssistant-2":"https://plus.unsplash.com/premium_photo-1661905921900-a8b49e65feeb?q=80&w=1750&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-Chicago-LibraryAssistant-3":"https://plus.unsplash.com/premium_photo-1661961749677-13577d0f45da?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-Chicago-LibraryAssistant-4":"https://plus.unsplash.com/premium_photo-1663013352770-96ec42e9ef3a?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "USA-Chicago-SocialMediaAssistant-1":"https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-Chicago-SocialMediaAssistant-2":"https://images.unsplash.com/photo-1640441710596-d0b5e22edaac?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-Chicago-SocialMediaAssistant-3":"https://images.unsplash.com/photo-1577100078641-e92b0a906760?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-Chicago-SocialMediaAssistant-4":"https://images.unsplash.com/photo-1525284412981-f7591a441578?q=80&w=962&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "USA-LosAngeles-SocialMediaAssistant-1":"https://images.unsplash.com/photo-1599658880436-c61792e70672?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-SocialMediaAssistant-2":"https://images.unsplash.com/flagged/photo-1553267252-d100936057c1?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-SocialMediaAssistant-3":"https://images.unsplash.com/photo-1746014601017-4e515ef51722?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-SocialMediaAssistant-4":"https://plus.unsplash.com/premium_photo-1770404652945-a8dc40cf9571?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "USA-LosAngeles-Barista-1":"https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-Barista-2":"https://images.unsplash.com/photo-1513207993300-fcae548cb65f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-Barista-3":"https://images.unsplash.com/photo-1607613982330-4acfb339788b?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-Barista-4":"https://images.unsplash.com/photo-1564435408878-c4a4f2a3d0ed?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "USA-LosAngeles-CampusAmbassador-1":"https://plus.unsplash.com/premium_photo-1682787494765-44d02d12f5be?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-CampusAmbassador-2":"https://plus.unsplash.com/premium_photo-1736892868741-35bc1ae89091?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-CampusAmbassador-3":"https://plus.unsplash.com/premium_photo-1691873264177-cef9f6eb3ca3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-CampusAmbassador-4":"https://plus.unsplash.com/premium_photo-1716937388495-5d110f45eb5f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "USA-LosAngeles-RetailAssistant-1":"https://plus.unsplash.com/premium_photo-1664908223373-a6eeb394c918?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-RetailAssistant-2":"https://plus.unsplash.com/premium_photo-1701069513586-6ef24b7d0509?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-RetailAssistant-3":"https://plus.unsplash.com/premium_photo-1701069513633-80556b382995?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "USA-LosAngeles-RetailAssistant-4":"https://plus.unsplash.com/premium_photo-1664872564539-43f3ec3c89cb?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "Canada-Toronto-Barista-1": "https://images.pexels.com/photos/12149875/pexels-photo-12149875.jpeg",
  "Canada-Toronto-Barista-2": "https://images.pexels.com/photos/13736419/pexels-photo-13736419.jpeg",
  "Canada-Toronto-Barista-3": "https://images.pexels.com/photos/36729732/pexels-photo-36729732.jpeg",
  "Canada-Toronto-Barista-4": "https://images.pexels.com/photos/6612709/pexels-photo-6612709.jpeg",

  "Canada-Toronto-RetailAssistant-1": "https://plus.unsplash.com/premium_photo-1700495937709-b2c4201706d0?q=80&w=1394&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Toronto-RetailAssistant-2": "https://plus.unsplash.com/premium_photo-1663040492650-0432d392a4e9?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Toronto-RetailAssistant-3": "https://plus.unsplash.com/premium_photo-1683122051235-f18765466b30?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Toronto-RetailAssistant-4": "https://plus.unsplash.com/premium_photo-1779011154357-e0b5abc78299?q=80&w=1457&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "Canada-Toronto-RestaurantServer-1": "https://images.pexels.com/photos/6223235/pexels-photo-6223235.jpeg",
  "Canada-Toronto-RestaurantServer-2": "https://images.pexels.com/photos/22608708/pexels-photo-22608708.jpeg",
  "Canada-Toronto-RestaurantServer-3": "https://images.pexels.com/photos/6816363/pexels-photo-6816363.jpeg",
  "Canada-Toronto-RestaurantServer-4": "https://images.pexels.com/photos/22884691/pexels-photo-22884691.jpeg",

  "Canada-Toronto-CampusAmbassador-1": "https://images.pexels.com/photos/13804921/pexels-photo-13804921.png",
  "Canada-Toronto-CampusAmbassador-2": "https://images.pexels.com/photos/32555330/pexels-photo-32555330.jpeg",
  "Canada-Toronto-CampusAmbassador-3": "https://images.pexels.com/photos/8532376/pexels-photo-8532376.jpeg",
  "Canada-Toronto-CampusAmbassador-4": "https://images.pexels.com/photos/12324105/pexels-photo-12324105.jpeg",

  "Canada-Vancouver-SocialMediaAssistant-1": "https://images.pexels.com/photos/6016365/pexels-photo-6016365.jpeg",
  "Canada-Vancouver-SocialMediaAssistant-2": "https://images.pexels.com/photos/5428642/pexels-photo-5428642.jpeg",
  "Canada-Vancouver-SocialMediaAssistant-3": "https://images.pexels.com/photos/8547197/pexels-photo-8547197.jpeg",
  "Canada-Vancouver-SocialMediaAssistant-4": "https://images.pexels.com/photos/8511926/pexels-photo-8511926.jpeg",

  "Canada-Vancouver-Barista-1": "https://images.pexels.com/photos/31706054/pexels-photo-31706054.jpeg",
  "Canada-Vancouver-Barista-2": "https://images.pexels.com/photos/18177055/pexels-photo-18177055.jpeg",
  "Canada-Vancouver-Barista-3": "https://images.pexels.com/photos/38029436/pexels-photo-38029436.jpeg",
  "Canada-Vancouver-Barista-4": "https://images.pexels.com/photos/31228830/pexels-photo-31228830.jpeg",

  "Canada-Vancouver-LibraryAssistant-1": "https://images.pexels.com/photos/6549372/pexels-photo-6549372.jpeg",
  "Canada-Vancouver-LibraryAssistant-2": "https://images.pexels.com/photos/38543249/pexels-photo-38543249.jpeg",
  "Canada-Vancouver-LibraryAssistant-3": "https://images.pexels.com/photos/9572470/pexels-photo-9572470.jpeg",
  "Canada-Vancouver-LibraryAssistant-4": "https://images.pexels.com/photos/6549355/pexels-photo-6549355.jpeg",

  "Canada-Vancouver-RetailAssistant-1": "https://images.pexels.com/photos/8387808/pexels-photo-8387808.jpeg",
  "Canada-Vancouver-RetailAssistant-2": "https://images.pexels.com/photos/36730398/pexels-photo-36730398.jpeg",
  "Canada-Vancouver-RetailAssistant-3": "https://images.pexels.com/photos/7679782/pexels-photo-7679782.jpeg",
  "Canada-Vancouver-RetailAssistant-4": "https://images.pexels.com/photos/5418896/pexels-photo-5418896.jpeg",

  "Canada-Montreal-RestaurantServer-1": "https://plus.unsplash.com/premium_photo-1661382334045-30d663feff7c?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Montreal-RestaurantServer-2": "https://plus.unsplash.com/premium_photo-1661503121207-a3b40ab726ec?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Montreal-RestaurantServer-3": "https://plus.unsplash.com/premium_photo-1661388000270-a2cafbe65103?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Montreal-RestaurantServer-4": "https://images.unsplash.com/photo-1566670735914-b2038696981d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "Canada-Montreal-CampusAmbassador-1": "https://images.unsplash.com/photo-1662148965079-7fbb45160973?q=80&w=1416&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Montreal-CampusAmbassador-2": "https://images.unsplash.com/photo-1662657251418-f5e07f2c3bfd?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Montreal-CampusAmbassador-3": "https://images.unsplash.com/photo-1782468476932-b7f27b2e27b2?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Montreal-CampusAmbassador-4": "https://images.pexels.com/photos/12324105/pexels-photo-12324105.jpeg",

  "Canada-Montreal-Barista-1": "https://images.pexels.com/photos/38029436/pexels-photo-38029436.jpeg",
  "Canada-Montreal-Barista-2": "https://images.pexels.com/photos/6612709/pexels-photo-6612709.jpeg",
  "Canada-Montreal-Barista-3": "https://images.pexels.com/photos/12149875/pexels-photo-12149875.jpeg",
  "Canada-Montreal-Barista-4": "https://images.unsplash.com/photo-1513207993300-fcae548cb65f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",


  "Canada-Montreal-SocialMediaAssistant-1":"https://images.pexels.com/photos/8483975/pexels-photo-8483975.jpeg",
  "Canada-Montreal-SocialMediaAssistant-2":"https://images.pexels.com/photos/37583490/pexels-photo-37583490.jpeg",
  "Canada-Montreal-SocialMediaAssistant-3":"https://images.pexels.com/photos/17604736/pexels-photo-17604736.jpeg",
  "Canada-Montreal-SocialMediaAssistant-4":"https://images.pexels.com/photos/32900867/pexels-photo-32900867.jpeg",


  "Canada-Ottawa-LibraryAssistant-1":"https://images.pexels.com/photos/8199603/pexels-photo-8199603.jpeg",
  "Canada-Ottawa-LibraryAssistant-2":"https://images.pexels.com/photos/6609364/pexels-photo-6609364.jpeg",
  "Canada-Ottawa-LibraryAssistant-3":"https://images.pexels.com/photos/12851697/pexels-photo-12851697.jpeg",
  "Canada-Ottawa-LibraryAssistant-4":"https://images.pexels.com/photos/7912969/pexels-photo-7912969.jpeg",

  "Canada-Ottawa-RetailAssistant-1":"https://images.pexels.com/photos/6116862/pexels-photo-6116862.jpeg",
  "Canada-Ottawa-RetailAssistant-2":"https://images.pexels.com/photos/8387133/pexels-photo-8387133.jpeg",
  "Canada-Ottawa-RetailAssistant-3":"https://images.pexels.com/photos/8422732/pexels-photo-8422732.jpeg",
  "Canada-Ottawa-RetailAssistant-4":"https://images.pexels.com/photos/35358950/pexels-photo-35358950.jpeg",

  "Canada-Ottawa-CampusAmbassador-1":"https://plus.unsplash.com/premium_photo-1682787494765-44d02d12f5be?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Ottawa-CampusAmbassador-2":"https://plus.unsplash.com/premium_photo-1736892868741-35bc1ae89091?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Ottawa-CampusAmbassador-3":"https://plus.unsplash.com/premium_photo-1691873264177-cef9f6eb3ca3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Canada-Ottawa-CampusAmbassador-4":"https://plus.unsplash.com/premium_photo-1716937388495-5d110f45eb5f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "Canada-Ottawa-RestaurantServer-1":"https://pixabay.com/images/download/u_7cua84gu77-brunch-10202949_1920.jpg",
  "Canada-Ottawa-RestaurantServer-2":"https://images.pexels.com/photos/31752127/pexels-photo-31752127.jpeg",
  "Canada-Ottawa-RestaurantServer-3":"https://images.pexels.com/photos/4349785/pexels-photo-4349785.jpeg",
  "Canada-Ottawa-RestaurantServer-4":"https://images.pexels.com/photos/28945116/pexels-photo-28945116.jpeg",

  "Australia-Melbourne-Barista-1": "https://images.pexels.com/photos/5865209/pexels-photo-5865209.jpeg",
  "Australia-Melbourne-Barista-2": "https://images.pexels.com/photos/31353702/pexels-photo-31353702.jpeg",
  "Australia-Melbourne-Barista-3": "https://images.pexels.com/photos/6205626/pexels-photo-6205626.jpeg",
  "Australia-Melbourne-Barista-4": "https://images.pexels.com/photos/6612669/pexels-photo-6612669.jpeg",

  "Australia-Melbourne-RetailAssistant-1": "https://images.pexels.com/photos/6127377/pexels-photo-6127377.jpeg",
  "Australia-Melbourne-RetailAssistant-2": "https://images.pexels.com/photos/6545325/pexels-photo-6545325.jpeg",
  "Australia-Melbourne-RetailAssistant-3": "https://images.pexels.com/photos/7679682/pexels-photo-7679682.jpeg",
  "Australia-Melbourne-RetailAssistant-4": "https://images.pexels.com/photos/3993116/pexels-photo-3993116.jpeg",

  "Australia-Melbourne-CampusAmbassador-1": "https://images.pexels.com/photos/7964484/pexels-photo-7964484.jpeg",
  "Australia-Melbourne-CampusAmbassador-2": "https://images.pexels.com/photos/11121323/pexels-photo-11121323.jpeg",
  "Australia-Melbourne-CampusAmbassador-3": "https://images.pexels.com/photos/7683626/pexels-photo-7683626.jpeg",
  "Australia-Melbourne-CampusAmbassador-4": "https://images.pexels.com/photos/7683744/pexels-photo-7683744.jpeg",

  "Australia-Melbourne-LibraryAssistant-1": "https://images.unsplash.com/photo-1544185310-0b3cf501672b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Australia-Melbourne-LibraryAssistant-2": "https://plus.unsplash.com/premium_photo-1683535508640-bbaad26dd15b?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Australia-Melbourne-LibraryAssistant-3": "https://plus.unsplash.com/premium_photo-1682284548784-77dfbcc59803?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Australia-Melbourne-LibraryAssistant-4": "https://plus.unsplash.com/premium_photo-1664372145865-c7526455ea94?q=80&w=1738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "Australia-Sydney-RestaurantServer-1":"https://img.magnific.com/free-photo/we-serve-best-cakes_637285-7884.jpg?semt=ais_hybrid&w=740&q=80",
  "Australia-Sydney-RestaurantServer-2":"https://blog.typsy.com/hs-fs/hubfs/How%20to%20be%20a%20good%20server-%20Top%2010%20server%20etiquette%20tips_750x403.png?width=731&name=How%20to%20be%20a%20good%20server-%20Top%2010%20server%20etiquette%20tips_750x403.png",
  "Australia-Sydney-RestaurantServer-3":"https://www.touchbistro.com/wp-content/uploads/2021/09/restaurant-server-job-description-inset-1.jpg",
  "Australia-Sydney-RestaurantServer-4":"https://media.istockphoto.com/id/1146671798/photo/waiter-serving-group-of-female-friends-meeting-for-drinks-and-food-in-restaurant.jpg?s=612x612&w=0&k=20&c=GODgts41RQ4IJYnplQUnPhAbpynQ8H2Yo21aKIl4iZg=",
  
  "Australia-Sydney-SocialMediaAssistant-1": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1415&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Australia-Sydney-SocialMediaAssistant-2": "https://images.unsplash.com/photo-1613347761493-4060c969cd28?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Australia-Sydney-SocialMediaAssistant-3": "https://images.unsplash.com/photo-1645848949816-686bca41518e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "Australia-Sydney-SocialMediaAssistant-4": "https://images.unsplash.com/photo-1579983093089-59686db09ac4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "Australia-Sydney-Barista-1":"https://images.pexels.com/photos/38029436/pexels-photo-38029436.jpeg",
  "Australia-Sydney-Barista-2":"https://images.pexels.com/photos/6612709/pexels-photo-6612709.jpeg",
  "Australia-Sydney-Barista-3":"https://images.pexels.com/photos/12149875/pexels-photo-12149875.jpeg",
  "Australia-Sydney-Barista-4":"https://images.unsplash.com/photo-1513207993300-fcae548cb65f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",


  "Australia-Sydney-RetailAssistant-1": "https://images.pexels.com/photos/20052448/pexels-photo-20052448.jpeg",
  "Australia-Sydney-RetailAssistant-2": "https://youthjobs.co.za/wp-content/uploads/2019/02/AE-3.jpg",
  "Australia-Sydney-RetailAssistant-3": "https://www.pax.us/wp-content/uploads/2024/04/smiling-woman-looking-at-clothes-in-boutique-with-2023-11-27-05-22-11-utc-1-scaled.jpg",
  "Australia-Sydney-RetailAssistant-4": "https://www.jobma.com/blog/wp-content/uploads/2024/04/Retail-Customer-Service-Representatives-Hiring-Complete-Insights.png",

  "Australia-Brisbane-LibraryAssistant-1": "https://skillsroad.com.au/getmedia/7c032049-90fc-4a36-8460-a5894420597b/library_assistants_careers.png?height=400&width=800&ext=.png",
  "Australia-Brisbane-LibraryAssistant-2": "https://media.istockphoto.com/id/964284220/photo/college-student-checks-out-books-from-campus-library.jpg?s=612x612&w=0&k=20&c=b5k3SCumScj_YgJx0Hnpj0pvP4sN02YTQuefDigjdwI=",
  "Australia-Brisbane-LibraryAssistant-3": "https://media.istockphoto.com/id/1694509395/photo/librarian-serving-people-in-a-library.jpg?s=612x612&w=0&k=20&c=KmoBcmnUCv3PV09a_1jUizT8dsKCcgLBFtE4756fiPU=",
  "Australia-Brisbane-LibraryAssistant-4": "https://cdn.careeronestop.org/OccVids/OccupationVideos/25-4031.00.jpg",

  "Australia-Brisbane-CampusAmbassador-1": "https://tse2.mm.bing.net/th/id/OIP.wWMz3xB0Add-oACrqpnrUAHaEc?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Australia-Brisbane-CampusAmbassador-2": "https://eveconsultancy.in/wp-content/uploads/2025/09/unnamed-9-1.jpg",
  "Australia-Brisbane-CampusAmbassador-3": "https://www.alibabaprinting.sg/wp-content/uploads/campus-ambassadors-1024x585.jpg",
  "Australia-Brisbane-CampusAmbassador-4": "https://tse4.mm.bing.net/th/id/OIP.Drik5gI5TKwmftVcoaZdogHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",

  "Australia-Brisbane-RestaurantServer-1": "https://www.posusa.com/wp-content/uploads/2022/08/restaurant-server-waiter.jpg",
  "Australia-Brisbane-RestaurantServer-2": "https://gardiffepos.com/wp-content/uploads/2022/06/AdobeStock_334401904-900x600.jpeg",
  "Australia-Brisbane-RestaurantServer-3": "https://media.istockphoto.com/id/1364471380/photo/welcoming-female-waitress-is-taking-order-from-couple-in-restaurante.jpg?s=170667a&w=0&k=20&c=ZoaN_8tCJe-bm1Ns1WRR_iMxeKZ2vfXxXFukPWM2A9c=",
  "Australia-Brisbane-RestaurantServer-4": "https://www.shutterstock.com/image-photo/couple-caucasian-man-woman-talking-600nw-2426000715.jpg",

  "Australia-Brisbane-Barista-1": "https://tse1.mm.bing.net/th/id/OIP.OZ9M68mzpU0c_th3jkmVkgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Australia-Brisbane-Barista-2": "https://tse1.mm.bing.net/th/id/OIP.BIuTbWOS8UMSslyk411qxQHaE7?r=0&w=509&h=339&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Australia-Brisbane-Barista-3": "https://img.freepik.com/premium-photo/barista-brewing-coffee-trendy-coffee-shop_985067-2193.jpg",
  "Australia-Brisbane-Barista-4": "https://images.stockcake.com/public/f/6/e/f6e05632-9977-4e4b-b5a3-ac29959c1a84_large/barista-making-coffee-stockcake.jpg",

  "Australia-Perth-RetailAssistant-1": "https://www.careers.govt.nz/assets/jobs/retail-sales-assistant/retail-sales-assistant-2.jpg",
  "Australia-Perth-RetailAssistant-2": "https://images.prismic.io/ricebowl/Z6SIRJbqstJ9-ShL_retailassistant.png?auto=format,compress",
  "Australia-Perth-RetailAssistant-3": "https://www.swanretail.co.uk/wp-content/uploads/2021/01/Omnichannel-EPoS-768x512.jpg",
  "Australia-Perth-RetailAssistant-4": "https://images.startups.co.uk/wp-content/uploads/2017/06/best-retail-pos-systems.jpeg",

  "Australia-Perth-SocialMediaAssistant-1": "https://tse4.mm.bing.net/th/id/OIP._JsV3tERbBtrD7Vt3-aDNAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Australia-Perth-SocialMediaAssistant-2": "https://thumbs.dreamstime.com/b/two-young-intercultural-female-managers-looking-one-another-smiles-working-together-over-presentation-workplace-199867456.jpg",
  "Australia-Perth-SocialMediaAssistant-3": "https://media.istockphoto.com/id/476258318/photo/enjoying-a-light-hearted-moment-at-work.jpg?s=170667a&w=0&k=20&c=hRpnW8IXOje0yG87WuyjJhLufilY3s6MBISA2ioFfPw=",
  "Australia-Perth-SocialMediaAssistant-4": "https://blog.mentalhealthacademy.com.au/wp-content/uploads/2023/08/Assessing-the-Evidence.jpg",

  "Australia-Perth-LibraryAssistant-1": "https://img.freepik.com/premium-photo/pretty-librarian-working-library_13339-110867.jpg?w=2000",
  "Australia-Perth-LibraryAssistant-2": "https://img.freepik.com/premium-photo/student-studying-library-with-computer_13339-255470.jpg",
  "Australia-Perth-LibraryAssistant-3": "https://c8.alamy.com/comp/CPCYYG/a-librarian-working-the-old-aberystwyth-carnegie-funded-public-lending-CPCYYG.jpg",
  "Australia-Perth-LibraryAssistant-4": "https://i.pinimg.com/originals/a3/d2/0f/a3d20f0c0910f9c45d97c2c22f6c29e8.jpg",

  "Australia-Perth-RestaurantServer-1": "https://tse3.mm.bing.net/th/id/OIP.OtOZ6S0qr6valJmbQVV50gHaD4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Australia-Perth-RestaurantServer-2": "https://media.istockphoto.com/id/1306312396/photo/couple-happy-to-receive-their-dinner-in-restaurant.jpg?s=170667a&w=0&k=20&c=7tlDERWMG9a9pU8QzAaIuSZsxEK9gISAS_xq4KxPUrY=",
  "Australia-Perth-RestaurantServer-3": "https://img.freepik.com/premium-photo/restaurant-staff-matching-uniforms-serving-dinner_1079150-250764.jpg",
  "Australia-Perth-RestaurantServer-4": "https://www.liveabout.com/thmb/ETHrCPWu-Yca1w3GfiefpeUdEhw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/restaurant_server-763162929-5a494b154e4f7d003a932758.jpg",

};

// These names are now generated separately for EACH city.
// Example: London Barista jobs and New York Barista jobs have different stores.
const jobInfo = {
  Barista: {
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80",
    companies: (city) => [
      `${city} Brew House`,
      `Bean & Bloom ${city}`,
      `${city} Roasters`,
      `Corner Cup ${city}`,
    ],
    description: (city) =>
      `Prepare drinks, serve customers, take orders, and support a friendly café team in ${city}.`,
    requirements: [
      "Friendly customer-service skills",
      "Flexible shift availability",
      "Comfortable in a fast-paced environment",
    ],
  },

  "Retail Assistant": {
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    companies: (city) => [
      `${city} Style Co.`,
      `Urban Market ${city}`,
      `${city} Fashion House`,
      `The ${city} Store`,
    ],
    description: (city) =>
      `Help customers, organise stock, maintain displays, and support checkout operations in ${city}.`,
    requirements: [
      "Positive and helpful attitude",
      "Good communication skills",
      "Weekend availability preferred",
    ],
  },

  "Restaurant Server": {
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
    companies: (city) => [
      `${city} Kitchen`,
      `The ${city} Table`,
      `${city} Street Eats`,
      `Harbour Grill ${city}`,
    ],
    description: (city) =>
      `Welcome guests, take orders, serve food, and support restaurant operations in ${city}.`,
    requirements: [
      "Teamwork skills",
      "Evening availability",
      "Comfortable in a busy setting",
    ],
  },

  "Library Assistant": {
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
    companies: (city) => [
      `${city} Central Library`,
      `${city} Learning Hub`,
      `${city} Student Library`,
      `${city} Book Centre`,
    ],
    description: (city) =>
      `Support visitors, organise resources, and maintain a calm study environment in ${city}.`,
    requirements: [
      "Organised working style",
      "Attention to detail",
      "Helpful communication skills",
    ],
  },

  "Campus Ambassador": {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    companies: (city) => [
      `${city} Student Union`,
      `${city} Campus Connect`,
      `${city} StudyHub`,
      `${city} Student Network`,
    ],
    description: (city) =>
      `Promote events, connect with students, and represent student initiatives around ${city}.`,
    requirements: [
      "Confident communication",
      "Interest in student events",
      "An active campus presence",
    ],
  },

  "Social Media Assistant": {
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
    companies: (city) => [
      `${city} Creative Studio`,
      `${city} Local Loop`,
      `${city} Digital House`,
      `${city} Content Lab`,
    ],
    description: (city) =>
      `Create content, write captions, schedule posts, and support social-media campaigns in ${city}.`,
    requirements: [
      "Strong writing skills",
      "Social-media familiarity",
      "Creative and organised mindset",
    ],
  },
};

// Creates 256 unique listings:
// 4 countries × 4 cities × 4 job types × 4 jobs.
const allJobs = Object.entries(cityJobTypes).flatMap(([country, cities]) =>
  Object.entries(cities).flatMap(([city, jobTypes]) =>
    jobTypes.flatMap((type) =>
      jobInfo[type].companies(city).map((company, index) => {
        const rawTypeKey = type.replace(/\s+/g, "");

        const imageKey = `${country}-${city}-${rawTypeKey}-${index + 1}`;

        const compactCityImageKey = `${country}-${city.replace(
          /\s+/g,
          ""
        )}-${rawTypeKey}-${index + 1}`;

        return {
          id: `${country}-${city}-${type}-${company}`,
          country,
          city,
          type,
          company,
          title: `${type} — ${company}`,

          image:
            jobImageLinks[imageKey] ||
            jobImageLinks[compactCityImageKey] ||
            jobInfo[type].image,

          description: jobInfo[type].description(city),
          requirements: jobInfo[type].requirements,
          pay: payByCountry[country],
          hours: index % 2 === 0 ? "10–16 hours/week" : "12–20 hours/week",
        };
      })
    )
  )
);

export default function PartTimeWork() {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [jobType, setJobType] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  const availableCities = useMemo(
    () => (country ? countryCities[country] : []),
    [country]
  );

  const availableJobTypes = useMemo(
    () => (country && city ? cityJobTypes[country][city] : []),
    [country, city]
  );

  const matchingJobs = useMemo(() => {
    if (!hasSearched) return [];

    return allJobs.filter(
      (job) =>
        job.country === country &&
        job.city === city &&
        job.type === jobType
    );
  }, [country, city, jobType, hasSearched]);

  function handleCountryChange(event) {
    setCountry(event.target.value);
    setCity("");
    setJobType("");
    setHasSearched(false);
    setError("");
  }

  function handleCityChange(event) {
    setCity(event.target.value);
    setJobType("");
    setHasSearched(false);
    setError("");
  }

  function handleJobTypeChange(event) {
    setJobType(event.target.value);
    setHasSearched(false);
    setError("");
  }

  function handleSearch() {
    if (!country || !city || !jobType) {
      setHasSearched(false);
      setError("Please select country, city, and job type.");
      return;
    }

    setError("");
    setHasSearched(true);
  }

  return (
    <>
      <style>{`
        :root {
          --navy: #102a43;
          --dark-navy: #081c2d;
          --beige: #FAF8F4;
          --brown: #0077B6;
          --brown-dark: #102A43;
          --text: #243b53;
        }

        * { box-sizing: border-box; }

        .ptw-page {
          min-height: 100vh;
          background: var(--beige);
          color: var(--text);
        }

        .ptw-container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ptw-hero {
          padding: 88px 24px 108px;
          color: white;
          background:
            linear-gradient(90deg, rgba(8, 28, 45, .96), rgba(16, 42, 67, .72)),
            url("https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85")
            center / cover;
        }

        .ptw-eyebrow {
          margin: 0 0 11px;
          color: #FAF8F4;
          font-size: .78rem;
          font-weight: 800;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .ptw-hero h1 {
          max-width: 720px;
          margin: 0;
          font-size: clamp(2.35rem, 5vw, 4.5rem);
          line-height: 1.05;
        }

        .ptw-hero-text {
          max-width: 650px;
          margin: 20px 0 0;
          color: #edf2f7;
          font-size: 1.08rem;
          line-height: 1.65;
        }

        .ptw-filter-box {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr auto;
          gap: 18px;
          margin-top: -53px;
          padding: 34px;
          border-radius: 18px;
          background: white;
          box-shadow: 0 18px 45px rgba(16, 42, 67, .18);
        }

        .ptw-field {
          width: 100%;
          min-height: 58px;
          padding: 0 16px;
          border: 1px solid #FAF8F4;
          border-radius: 11px;
          outline-color: var(--brown);
          background: #fffdf9;
          color: var(--text);
          font: inherit;
          font-size: 1rem;
        }

        .ptw-field:disabled {
          cursor: not-allowed;
          opacity: .58;
        }

        .ptw-button {
          min-height: 58px;
          padding: 0 28px;
          border: 0;
          border-radius: 11px;
          background: var(--brown);
          color: white;
          font: inherit;
          font-size: 1rem;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }

        .ptw-button:hover { background: var(--brown-dark); }

        .ptw-error {
          grid-column: 1 / -1;
          margin: -4px 0 0;
          color: #af2d20;
          font-weight: 700;
        }

        .ptw-jobs-section {
          min-height: 420px;
          padding: 68px 0 78px;
        }

        .ptw-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 25px;
        }

        .ptw-heading h2,
        .ptw-guide-card h2,
        .ptw-protection h2 {
          margin: 0;
          color: var(--navy);
          font-size: clamp(1.75rem, 3vw, 2.35rem);
        }

        .ptw-heading > p {
          margin: 0;
          color: #627d98;
          font-weight: 700;
        }

        .ptw-job-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .ptw-job-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 28px rgba(16, 42, 67, .10);
        }

        .ptw-job-image {
          position: relative;
          height: 155px;
          background-position: center;
          background-size: cover;
        }

        .ptw-job-image::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent, rgba(8, 28, 45, .35));
        }

        .ptw-type {
          position: absolute;
          z-index: 1;
          bottom: 12px;
          left: 12px;
          padding: 6px 10px;
          border-radius: 20px;
          background: #f6e3ca;
          color: var(--brown-dark);
          font-size: .75rem;
          font-weight: 800;
        }

        .ptw-job-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 18px;
        }

        .ptw-job-content h3 {
          margin: 0;
          color: var(--navy);
          font-size: 1.08rem;
          line-height: 1.35;
        }

        .ptw-location {
          margin: 9px 0;
          color: var(--brown);
          font-size: .86rem;
          font-weight: 800;
        }

        .ptw-job-description {
          margin: 7px 0 16px;
          color: #526b84;
          font-size: .9rem;
          line-height: 1.52;
        }

        .ptw-meta {
          margin: auto 0 15px;
          color: #526b84;
          font-size: .8rem;
          font-weight: 700;
          line-height: 1.7;
        }

        .ptw-details-button {
          width: 100%;
          padding: 10px;
          border: 1px solid var(--brown);
          border-radius: 8px;
          background: white;
          color: var(--brown-dark);
          font: inherit;
          font-weight: 800;
          cursor: pointer;
        }

        .ptw-details-button:hover {
          background: var(--brown);
          color: white;
        }

        .ptw-info {
          padding: 76px 0;
          background: var(--navy);
        }

        .ptw-info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .ptw-guide-card,
        .ptw-protection {
          padding: 30px;
          border-radius: 16px;
          background: #fffaf3;
        }

        .ptw-guide-card li,
        .ptw-protection li,
        .ptw-protection p {
          color: #425e78;
          line-height: 1.6;
        }

        .ptw-guide-card li,
        .ptw-protection li { margin: 10px 0; }

        .ptw-protection {
          margin-top: 24px;
          border-left: 6px solid var(--brown);
          background: #FAF8F4;
        }

        .ptw-protection h2 { color: var(--brown-dark); }
        .ptw-protection p,
        .ptw-protection li { color: #4b3527; }

        .ptw-modal-backdrop {
          position: fixed;
          z-index: 1000;
          inset: 0;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(8, 28, 45, .75);
        }

        .ptw-modal {
          position: relative;
          width: min(640px, 100%);
          max-height: 92vh;
          overflow: auto;
          border-radius: 16px;
          background: white;
          box-shadow: 0 24px 60px rgba(0, 0, 0, .3);
        }

        .ptw-modal-image {
          height: 180px;
          background-position: center;
          background-size: cover;
        }

        .ptw-modal-content { padding: 28px; }

        .ptw-modal-content h2,
        .ptw-modal-content h3 { color: var(--navy); }

        .ptw-modal-content p,
        .ptw-modal-content li {
          color: #526b84;
          line-height: 1.6;
        }

        .ptw-close {
          position: absolute;
          top: 13px;
          right: 13px;
          width: 38px;
          height: 38px;
          border: 0;
          border-radius: 50%;
          background: white;
          color: var(--navy);
          font-size: 1.4rem;
          cursor: pointer;
        }

        @media (max-width: 1000px) {
          .ptw-job-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 760px) {
          .ptw-filter-box { grid-template-columns: 1fr 1fr; }
          .ptw-button { grid-column: span 2; }
          .ptw-info-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 520px) {
          .ptw-container { width: min(100% - 28px, 1180px); }
          .ptw-hero { padding: 65px 14px 95px; }
          .ptw-filter-box,
          .ptw-job-grid { grid-template-columns: 1fr; }
          .ptw-button { grid-column: auto; }
          .ptw-heading { align-items: start; flex-direction: column; }
        }
      `}</style>

      <main className="ptw-page">
        <motion.section
  className="ptw-hero"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.7 }}
>
          <div className="ptw-container">
            <p className="ptw-eyebrow">Globalyn opportunities</p>
            <motion.h1
  initial={{ opacity: 0, y: 25 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, delay: 0.2 }}
>
  Find work that fits around your studies.
</motion.h1>
            <motion.p
  className="ptw-hero-text"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, delay: 0.35 }}
>
  Discover student-friendly part-time opportunities across the UK,
  USA, Australia, and Canada.
</motion.p>
          </div>
        </motion.section>

        <motion.section
  className="ptw-container ptw-filter-box"
  initial={{ opacity: 0, y: 35 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.25 }}
>
          <select
            className="ptw-field"
            value={country}
            onChange={handleCountryChange}
          >
            <option value="">Select Country</option>
            {Object.keys(countryCities).map((countryName) => (
              <option key={countryName} value={countryName}>
                {countryName}
              </option>
            ))}
          </select>

          <select
            className="ptw-field"
            value={city}
            onChange={handleCityChange}
            disabled={!country}
          >
            <option value="">Select City</option>
            {availableCities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>

          <select
            className="ptw-field"
            value={jobType}
            onChange={handleJobTypeChange}
            disabled={!city}
          >
            <option value="">Select Job Type</option>
            {availableJobTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <motion.button
  className="ptw-button"
  onClick={handleSearch}
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
>
  Search Jobs
</motion.button>

          {error && <p className="ptw-error">{error}</p>}
        </motion.section>

        <section className="ptw-container ptw-jobs-section">
          {hasSearched && (
            <>
              <div className="ptw-heading">
                <div>
                  <p className="ptw-eyebrow" style={{ color: "#0077B6" }}>
                    Available opportunities
                  </p>
                  <h2>
                    {jobType} jobs in {city}
                  </h2>
                </div>

                <p>{matchingJobs.length} jobs found</p>
              </div>

              <motion.div
  className="ptw-job-grid"
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  }}
>
                {matchingJobs.map((job) => (
  <motion.article
    className="ptw-job-card"
    key={job.id}
    variants={{
      hidden: {
        opacity: 0,
        y: 30,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      },
    }}
    whileHover={{
      y: -8,
      scale: 1.015,
    }}
  >
                    <div
                      className="ptw-job-image"
                      style={{ backgroundImage: `url(${job.image})` }}
                    >
                      <span className="ptw-type">{job.type}</span>
                    </div>

                    <div className="ptw-job-content">
                      <h3>{job.title}</h3>

                      <p className="ptw-location">
                        {job.city}, {job.country}
                      </p>

                      <p className="ptw-job-description">{job.description}</p>

                      <div className="ptw-meta">
                        <div>{job.pay}</div>
                        <div>{job.hours}</div>
                      </div>

                      <motion.button
  className="ptw-details-button"
  onClick={() => setSelectedJob(job)}
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
>
  View Details
</motion.button>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </>
          )}
        </section>

        <section className="ptw-info">
          <div className="ptw-container">
            <motion.div
  className="ptw-info-grid"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }}
>
              <motion.article
  className="ptw-guide-card"
  variants={{
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }}
>
                <p className="ptw-eyebrow" style={{ color: "#0077B6" }}>
                  Part-time work guide
                </p>

                <h2>{country ? `Working in ${country}` : "Before you start"}</h2>

                <ul>
                  <li>
                    {country
                      ? workGuide[country]
                      : "Check your visa or study-permit work conditions before accepting a job."}
                  </li>
                  <li>Agree on your pay, hours, role, and training terms in writing.</li>
                  <li>Keep your contract, work schedule, and payslips safely stored.</li>
                </ul>
              </motion.article>

              <motion.article
  className="ptw-guide-card"
  variants={{
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }}
>
                <p className="ptw-eyebrow" style={{ color: "#0077B6" }}>
                  Work smart
                </p>

                <h2>Balance work and studies</h2>

                <ul>
                  <li>Choose shifts that do not interfere with classes or exams.</li>
                  <li>Keep a record of every shift and the hours you actually work.</li>
                  <li>Contact your university support team if a job situation feels unsafe.</li>
                </ul>
              </motion.article>
              </motion.div>
            </div>

            <motion.article
  className="ptw-protection"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6 }}
>
              <h2>Protect yourself from unfair work practices</h2>

              <p>
                Be careful if an employer asks you to do unpaid or “free”
                training that includes real productive work. Genuine training
                should have clear terms, supervision, and a defined purpose.
              </p>

              <p><strong>Ask these questions before accepting a job:</strong></p>

              <ul>
                <li>Is the training paid? If not, why?</li>
                <li>How long is the training period and what work will I do?</li>
                <li>What is my hourly rate and when will I be paid?</li>
                <li>Can I have the job description and contract in writing?</li>
                <li>Who can I contact if my hours or pay differ from the agreement?</li>
              </ul>
              
            </motion.article>
          
        </section>
      </main>

      {selectedJob && (
  <motion.div
    className="ptw-modal-backdrop"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
    onMouseDown={() => setSelectedJob(null)}
  >
          <motion.section
  className="ptw-modal"
  role="dialog"
  aria-modal="true"
  onMouseDown={(event) => event.stopPropagation()}
  initial={{ opacity: 0, y: 40, scale: 0.96 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  exit={{ opacity: 0, y: 40, scale: 0.96 }}
  transition={{
    duration: 0.4,
    ease: "easeOut",
  }}
>
            <div
              className="ptw-modal-image"
              style={{ backgroundImage: `url(${selectedJob.image})` }}
            />

            <button
              className="ptw-close"
              onClick={() => setSelectedJob(null)}
              aria-label="Close job details"
            >
              ×
            </button>

            <div className="ptw-modal-content">
              <p className="ptw-eyebrow" style={{ color: "#0077B6" }}>
                {selectedJob.type} · {selectedJob.company}
              </p>

              <h2>{selectedJob.title}</h2>

              <p>
                <strong>
                  {selectedJob.city}, {selectedJob.country}
                </strong>
              </p>

              <p>
                <strong>{selectedJob.pay}</strong> · {selectedJob.hours}
              </p>

              <p>{selectedJob.description}</p>

              <h3>What you’ll need</h3>

              <ul>
                {selectedJob.requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>

              <button
                className="ptw-button"
                onClick={() => setSelectedJob(null)}
              >
                Close Details
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </>
  );
}