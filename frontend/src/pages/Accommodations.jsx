import { useState,useEffect  } from "react"
import { motion, AnimatePresence } from "framer-motion"

function Accommodations() {
  const [country, setCountry] = useState("")
  const [university, setUniversity] = useState("")
  const [searched, setSearched] = useState(false)

  const [showQuiz, setShowQuiz] = useState(false)
  const [budget, setBudget] = useState("")
  const [roomType, setRoomType] = useState("")

  const [selectedAccommodation, setSelectedAccommodation] = useState(null)
  const [shortlisted, setShortlisted] = useState([])

  const user = JSON.parse(
  localStorage.getItem("globalynUser")
)

useEffect(() => {

  if (!user) return

  const saved = JSON.parse(
    user.savedAccommodations || "[]"
  )

  setShortlisted(saved)

}, [])

  // =====================================================
  // UNIVERSITY + ACCOMMODATION DATA
  // 4 Countries × 4 Universities × 4 Accommodations
  // =====================================================

  const accommodationData = {
    UK: {
      universities: {
        "University of Westminster": [
          {
            id: "uk-west-1",
            name: "iQ Paris Gardens",
            location: "Near Westminster Campus",
            distance: "0.7 km",
            rent: "₹19,500/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://www.gobritanya.com/images/residences/8/iq-paris-gardens-shared-kitchen.jpg",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "A modern student residence located close to the University of Westminster with excellent transport connectivity.",
          },
          {
            id: "uk-west-2",
            name: "Chapter Westminster",
            location: "Central London",
            distance: "1.0 km",
            rent: "₹22,000/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://assets.amberstudent.com/inventories/1539092/f970b1f2.webp",
            facilities: ["Wi-Fi", "Study Area", "Gym", "Cinema"],
            description:
              "Premium student accommodation in central London with study spaces and modern student facilities.",
          },
          {
            id: "uk-west-3",
            name: "Scape Shoreditch",
            location: "Shoreditch, London",
            distance: "1.8 km",
            rent: "₹18,000/month",
            room: "Shared Room",
            rating: "4.5",
            image: "https://accommodationforstudents.com/cdn-cgi/image/f=auto,q=85,w=820,h=547,fit=cover/https://afs-pbsa-images-prod.s3.eu-west-2.amazonaws.com/lphs_179411_additional814202594607AM.jpg",
            facilities: ["Wi-Fi", "Laundry", "Common Room", "Security"],
            description:
              "Affordable student-friendly accommodation with shared and social spaces.",
          },
          {
            id: "uk-west-4",
            name: "London Nest",
            location: "Marylebone",
            distance: "1.2 km",
            rent: "₹24,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://londonnest.com/wp-content/uploads/bronze_en-suite_canvas-walthamstow-1-1500x750-1.webp",
            facilities: ["Wi-Fi", "Gym", "Study Room", "24/7 Security"],
            description:
              "A comfortable private studio option suitable for students looking for more privacy.",
          },
        ],

        "University of Manchester": [
          {
            id: "uk-man-1",
            name: "iQ Manchester Gardens",
            location: "Near Oxford Road",
            distance: "0.6 km",
            rent: "₹17,000/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://accommodationforstudents.com/cdn-cgi/image/f=auto,q=85,w=1200/https://afs-pbsa-images-prod.s3.eu-west-2.amazonaws.com/iq-images-jan-2025/Manchester%20Gardens/1.jpg",
            facilities: ["Wi-Fi", "Laundry", "Gym", "Security"],
            description:
              "Student accommodation close to the University of Manchester and Oxford Road.",
          },
          {
            id: "uk-man-2",
            name: "Vita Student Manchester",
            location: "First Street",
            distance: "1.1 km",
            rent: "₹23,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBT9loEInQ_GWml-XcZ7B-w9R36jzh6ZjTOUNZgBNfLYar-yMf7C7sLTY&s=10",
            facilities: ["Wi-Fi", "Gym", "Cinema", "Study Area"],
            description:
              "Premium student living with private studios and modern amenities.",
          },
          {
            id: "uk-man-3",
            name: "Manchester Student Village",
            location: "Fallowfield",
            distance: "2.0 km",
            rent: "₹15,500/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://accommodationforstudents.com/cdn-cgi/image/f=auto,q=85,w=1200,h=600,fit=cover/https://afs-pbsa-images-prod.s3.eu-west-2.amazonaws.com/lphs_4113_additional12152023103916AM.jpg",
            facilities: ["Wi-Fi", "Laundry", "Common Room", "Security"],
            description:
              "Budget-friendly accommodation popular with students in Manchester.",
          },
          {
            id: "uk-man-4",
            name: "The Grafton",
            location: "Grafton Street",
            distance: "1.4 km",
            rent: "₹20,000/month",
            room: "Ensuite Room",
            rating: "4.6",
            image: "https://media.mystudenthalls.com/app/uploads/2013/03/IMG_5316-HDR-1-scaled-1170x942.jpg",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Modern ensuite rooms with easy access to the university and city centre.",
          },
        ],

        "University of Oxford": [
          {
            id: "uk-ox-1",
            name: "Oxford Student House",
            location: "Central Oxford",
            distance: "0.9 km",
            rent: "₹21,000/month",
            room: "Private Room",
            rating: "4.7",
            image: "https://www.studentcastle.co.uk/media/2618/rsz_12551_oxford_lewis_0331.jpg?width=1200&height=750&rnd=132463703529770000",
            facilities: ["Wi-Fi", "Laundry", "Garden", "Security"],
            description:
              "Comfortable student housing located within easy reach of Oxford's university buildings.",
          },
          {
            id: "uk-ox-2",
            name: "Castle Mill",
            location: "Osney Mead",
            distance: "1.3 km",
            rent: "₹18,500/month",
            room: "Ensuite Room",
            rating: "4.5",
            image: "https://gradaccommodation.admin.ox.ac.uk/sites/g/files/vzsiac2296/files/gradaccommodation/images/media/single_studio_phase_2.jpg",
            facilities: ["Wi-Fi", "Study Area", "Laundry", "Security"],
            description:
              "Well-connected student accommodation with convenient access to central Oxford.",
          },
          {
            id: "uk-ox-3",
            name: "The Foundry",
            location: "Oxford City Centre",
            distance: "1.5 km",
            rent: "₹20,500/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://www.crm-students.com/resource/image/895472/landscape_ratio4x3/768/576/fb16b56bca0f3319bb58b6701d2b95c8/0DB44111CBD4BE59E043F911D9639482/crm-the-foundry-newcastle-03202024-135401.webp",
            facilities: ["Wi-Fi", "Common Room", "Laundry", "Security"],
            description:
              "Student-focused accommodation offering shared living spaces.",
          },
          {
            id: "uk-ox-4",
            name: "Oxford Point",
            location: "Headington",
            distance: "2.1 km",
            rent: "₹24,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://public.sturents.com/photos/8671700.jpg",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Modern private studio accommodation for students wanting additional privacy.",
          },
        ],

        "University of Cambridge": [
          {
            id: "uk-cam-1",
            name: "Cambridge Student Village",
            location: "Cambridge Centre",
            distance: "0.8 km",
            rent: "₹20,000/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://www.studentcastle.co.uk/media/u5kjrlm0/darwin-studio.jpg?width=1200&height=750&rnd=134281453975370000",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Student-friendly housing with convenient access to Cambridge university areas.",
          },
          {
            id: "uk-cam-2",
            name: "Castle Court",
            location: "Cambridge",
            distance: "1.1 km",
            rent: "₹22,500/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://dxp.plus/cdn-cgi/image/w=3840,q=90,f=webp,fit=contain/https://us-cdn.dxp.plus/efeeef7f-f318-40f3-8036-944c0df8c684/Leicester_CastleCourt_Premium1Ensuite_02.jpg.preview.png",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Comfortable ensuite accommodation designed for university students.",
          },
          {
            id: "uk-cam-3",
            name: "The Triangle",
            location: "Cambridge North",
            distance: "1.7 km",
            rent: "₹17,000/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://images.casita.com/uploads/buildings/1134/room/45368/orig/the-triangle--129292475920251225102137AM.jpg",
            facilities: ["Wi-Fi", "Common Room", "Laundry", "Security"],
            description:
              "Affordable student accommodation with shared social spaces.",
          },
          {
            id: "uk-cam-4",
            name: "Cambridge Heights",
            location: "Central Cambridge",
            distance: "1.4 km",
            rent: "₹24,500/month",
            room: "Studio",
            rating: "4.8",
            image: "https://www.visitcambridge.org/app/uploads/2025/10/Adina_The-Hobson-147-640x0-c-default.jpg",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Private studio accommodation with modern student facilities.",
          },
        ],
      },
    },

    // =====================================================
    // USA
    // =====================================================

    USA: {
      universities: {
        "Harvard University": [
          {
            id: "us-har-1",
            name: "Harvard Square Residence",
            location: "Harvard Square",
            distance: "0.5 km",
            rent: "₹25,000/month",
            room: "Private Room",
            rating: "4.8",
            image: "https://www.harvardsquarehotel.com/media/rsgntp1k/harvard-square-hotel-corner-king-alt.jpg?width=720&height=480&format=webp&quality=80&ranchor=center",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Student-friendly accommodation near Harvard Square with excellent access to campus.",
          },
          {
            id: "us-har-2",
            name: "Cambridge Student Living",
            location: "Cambridge",
            distance: "1.0 km",
            rent: "₹21,000/month",
            room: "Shared Room",
            rating: "4.5",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtNgECC0EB-cx3KVrAYcfDG1nh441ak1I2fAC7sTs5Ga98ef2xAXottzM&s=10",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Study Area"],
            description:
              "Affordable shared student accommodation close to Harvard University.",
          },
          {
            id: "us-har-3",
            name: "The Charles Residence",
            location: "Charles River Area",
            distance: "1.3 km",
            rent: "₹28,000/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/501546891.jpg?k=c0c25be550f0bef158026a77dd951ab9f722044a64bfbda3e3ec688ff5a1be9a&o=",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Modern ensuite accommodation close to campus and the Charles River.",
          },
          {
            id: "us-har-4",
            name: "Cambridge Heights",
            location: "Central Cambridge",
            distance: "1.8 km",
            rent: "₹30,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://cdn.beststudenthalls.com/media/listing/the-heights-birmingham/878770",
            facilities: ["Wi-Fi", "Gym", "Cinema", "Security"],
            description:
              "Premium private studio accommodation with modern facilities.",
          },
        ],

        "Stanford University": [
          {
            id: "us-stan-1",
            name: "Stanford Student Village",
            location: "Palo Alto",
            distance: "0.7 km",
            rent: "₹26,000/month",
            room: "Private Room",
            rating: "4.7",
            image: "https://rde.stanford.edu/sites/default/files/styles/half_width/public/image_text_images/Munger-28-web.jpg?itok=Ep8l2DQr",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Convenient student housing close to Stanford University.",
          },
          {
            id: "us-stan-2",
            name: "Palo Alto Residence",
            location: "Palo Alto",
            distance: "1.1 km",
            rent: "₹22,000/month",
            room: "Shared Room",
            rating: "4.5",
            image: "https://gopgolf.com/wp-content/uploads/2015/04/tne3kPOw.jpeg",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Affordable shared housing for students in Palo Alto.",
          },
          {
            id: "us-stan-3",
            name: "Stanford Heights",
            location: "University Avenue",
            distance: "1.4 km",
            rent: "₹27,000/month",
            room: "Ensuite Room",
            rating: "4.6",
            image: "https://images1.apartments.com/i2/EWrSpEQ16uYTPPWjdYvDTMGiNK5auEY1zZOy1BNdZ5k/110/stanford-heights-rocklin-ca-building-photo.jpg",
            facilities: ["Wi-Fi", "Study Area", "Gym", "Security"],
            description:
              "Modern ensuite rooms with convenient campus access.",
          },
          {
            id: "us-stan-4",
            name: "Palo Alto Studios",
            location: "Downtown Palo Alto",
            distance: "1.9 km",
            rent: "₹31,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://images1.apartments.com/i2/sc-zRBYnKMP9s81xKj6Epusp9CxgusQCjUeDNfhCAOY/117/rowe-at-pear-village-mountain-view-ca-building-photo.jpg?p=1",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Private studios suitable for students seeking independent living.",
          },
        ],

        "MIT": [
          {
            id: "us-mit-1",
            name: "MIT Campus Housing",
            location: "Cambridge",
            distance: "0.4 km",
            rent: "₹24,000/month",
            room: "Private Room",
            rating: "4.7",
            image: "https://capitalprojects.mit.edu/sites/default/files/styles/project_full_540x348/public/MIT%20East%20Parallels-13-540x348.jpg?itok=evUIgJCs",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Convenient accommodation near the MIT campus.",
          },
          {
            id: "us-mit-2",
            name: "Kendall Square Residence",
            location: "Kendall Square",
            distance: "0.9 km",
            rent: "₹28,000/month",
            room: "Ensuite Room",
            rating: "4.8",
            image: "https://ar.rdcpix.com/ca22dd26385faf6d3ed4ad21a14e0a51c-f1390981173rd-w1280_h960.webp",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Modern student residence close to Kendall Square and MIT.",
          },
          {
            id: "us-mit-3",
            name: "Boston Student Village",
            location: "Boston",
            distance: "1.8 km",
            rent: "₹19,000/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://prod-assets.amberstudent.com/inventories/56049/92ca4aee.jpg?w=600&fit=fill&q=80&auto=format&trim=auto",
            facilities: ["Wi-Fi", "Laundry", "Common Room", "Kitchen"],
            description:
              "Budget-friendly shared accommodation for students.",
          },
          {
            id: "us-mit-4",
            name: "Cambridge Studio Living",
            location: "Cambridge",
            distance: "1.5 km",
            rent: "₹30,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://images1.apartments.com/i2/snGx9Hf4FWp-yzzBkhvu0zUTIh9avDU-_kzAsAc-vtU/117/image.jpg",
            facilities: ["Wi-Fi", "Gym", "Cinema", "Security"],
            description:
              "Premium studio accommodation close to MIT.",
          },
        ],

        "University of California, Berkeley": [
          {
            id: "us-ber-1",
            name: "Berkeley Student Housing",
            location: "Near Campus",
            distance: "0.6 km",
            rent: "₹21,000/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://a0.muscache.com/im/pictures/hosting/Hosting-1222064149501383989/original/1efa27d6-8548-4198-bdb4-36b4df2d2e25.jpeg?im_w=720",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Student housing located close to UC Berkeley campus.",
          },
          {
            id: "us-ber-2",
            name: "Berkeley Village",
            location: "Downtown Berkeley",
            distance: "1.0 km",
            rent: "₹18,500/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://housing.berkeley.edu/wp-content/uploads/20230222_VirtualTourDay2_bhs_060-750px-700x500.jpg",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Affordable shared student accommodation in Berkeley.",
          },
          {
            id: "us-ber-3",
            name: "Campus Heights",
            location: "University Avenue",
            distance: "1.2 km",
            rent: "₹23,000/month",
            room: "Ensuite Room",
            rating: "4.6",
            image: "https://static.wixstatic.com/media/708d96_a794ba93bcdf4c3ea3283f79bebcb3bd~mv2.png/v1/fill/w_980,h_551,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/708d96_a794ba93bcdf4c3ea3283f79bebcb3bd~mv2.png",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Comfortable ensuite student rooms close to campus.",
          },
          {
            id: "us-ber-4",
            name: "Berkeley Studio House",
            location: "Central Berkeley",
            distance: "1.7 km",
            rent: "₹26,000/month",
            room: "Studio",
            rating: "4.7",
            image: "https://images.rentable.co/100004968/86608747/slide.webp",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Private studio accommodation for independent student living.",
          },
        ],
      },
    },

    // =====================================================
    // CANADA
    // =====================================================

    Canada: {
      universities: {
        "University of Toronto": [
          {
            id: "ca-tor-1",
            name: "Toronto Student Residence",
            location: "Downtown Toronto",
            distance: "0.6 km",
            rent: "₹19,000/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://utoronto.starrezhousing.com/StarRezPortalX/File/GetImage?imageName=056-1-scaled-1.jpeg&tableName=PortalPageWidget&tableID=17175&dateCreatedTicks=638580403875400000&hash=98625CDF",
            facilities: ["Wi-Fi", "Laundry", "Gym", "Security"],
            description:
              "Student accommodation located near the University of Toronto campus.",
          },
          {
            id: "ca-tor-2",
            name: "CampusOne Toronto",
            location: "College Street",
            distance: "0.9 km",
            rent: "₹23,000/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://campusonestudentresidencedt.torontohotels365.com/data/Images/OriginalPhoto/7638/763895/763895629/toronto-campusone-student-residence-downtown-toronto-image-3.JPEG",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Modern student residence with convenient campus access.",
          },
          {
            id: "ca-tor-3",
            name: "Toronto Student Village",
            location: "Spadina",
            distance: "1.5 km",
            rent: "₹16,000/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://assets.amberstudent.com/inventories/2119923/322ee14a.webp",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Budget-friendly shared accommodation for students.",
          },
          {
            id: "ca-tor-4",
            name: "Downtown Toronto Studios",
            location: "Downtown",
            distance: "1.8 km",
            rent: "₹25,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAr6BAjFzpUOEx91QJ9klFwk9FB2IVTe3knw-fS6JweJRQUXqAOC2WrAM&s=10",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Private studios for students who prefer independent living.",
          },
        ],

        "University of British Columbia": [
          {
            id: "ca-ubc-1",
            name: "UBC Student Residence",
            location: "University Endowment Lands",
            distance: "0.5 km",
            rent: "₹18,000/month",
            room: "Private Room",
            rating: "4.7",
            image: "https://you.ubc.ca/wp-content/uploads/2013/06/student-residence-room-okanagan-768x480.jpg",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Convenient student accommodation near the UBC campus.",
          },
          {
            id: "ca-ubc-2",
            name: "Vancouver Student Village",
            location: "West Point Grey",
            distance: "1.2 km",
            rent: "₹20,000/month",
            room: "Ensuite Room",
            rating: "4.6",
            image: "https://images1.apartments.com/i2/e5Yj-aK5q8WZ1Fno7Fe0H1KQ3272yA3lX5bcL0Vbi54/117/1200-hornby-street-vancouver-bc-building-photo.jpg?p=1",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Modern ensuite student housing in Vancouver.",
          },
          {
            id: "ca-ubc-3",
            name: "Pacific Student House",
            location: "Kitsilano",
            distance: "2.0 km",
            rent: "₹15,500/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://www.pacific.edu/sites/default/files/styles/2_col_img_style/public/2025-09/Grace%20Covell%20Hall%20Double%20Room_3.jpg?h=421be1c6&itok=nb9wNR9Z",
            facilities: ["Wi-Fi", "Kitchen", "Common Room", "Laundry"],
            description:
              "Affordable student accommodation near Vancouver's student areas.",
          },
          {
            id: "ca-ubc-4",
            name: "Vancouver Heights",
            location: "Vancouver",
            distance: "1.7 km",
            rent: "₹24,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://images.trvl-media.com/lodging/23000000/22870000/22861900/22861813/0a4e779e.jpg?impolicy=fcrop&w=1200&h=800",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Modern studio accommodation for students seeking privacy.",
          },
        ],

        "McGill University": [
          {
            id: "ca-mcg-1",
            name: "McGill Student Residence",
            location: "Downtown Montreal",
            distance: "0.4 km",
            rent: "₹18,500/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://www.mcgill.ca/students/housing/files/students.housing/styles/fullwidth_breakpoints_theme_moriarty_small_1x/public/blocks/single2_upper_residences.jpg?itok=U97-EaGw",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Student accommodation located close to McGill University.",
          },
          {
            id: "ca-mcg-2",
            name: "Montreal Student Village",
            location: "Downtown Montreal",
            distance: "0.9 km",
            rent: "₹21,000/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://cdn.universityliving.com/cms/zAGSCACGdzScT4PjYu77NHDdLyNUkf.jpg",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Comfortable ensuite accommodation in central Montreal.",
          },
          {
            id: "ca-mcg-3",
            name: "Montreal Student House",
            location: "Plateau",
            distance: "1.5 km",
            rent: "₹15,000/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://assets.amberstudent.com/inventories/1877352/1c8eadea.webp",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Affordable shared housing for students in Montreal.",
          },
          {
            id: "ca-mcg-4",
            name: "McGill Studio Living",
            location: "Montreal Centre",
            distance: "1.4 km",
            rent: "₹23,500/month",
            room: "Studio",
            rating: "4.8",
            image: "https://cdn.prod.website-files.com/671f03f16a9ff0cd1e15782e/691f3eef794fde1ad2557bd8_BT896_Rendu_studio.webp",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Private studio accommodation near McGill University.",
          },
        ],

        "University of Waterloo": [
          {
            id: "ca-wat-1",
            name: "Waterloo Student Village",
            location: "Near Campus",
            distance: "0.5 km",
            rent: "₹16,000/month",
            room: "Private Room",
            rating: "4.5",
            image: "https://uwaterloo.ca/campus-housing/sites/default/files/uploads/images/campus_housing-220520-0109.jpg",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Affordable student accommodation near the University of Waterloo.",
          },
          {
            id: "ca-wat-2",
            name: "UWaterloo Residence",
            location: "University Avenue",
            distance: "0.8 km",
            rent: "₹19,000/month",
            room: "Ensuite Room",
            rating: "4.6",
            image: "https://uwimprint.ca/wp-content/uploads/2025/01/uwp-photo.webp",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Modern ensuite accommodation close to campus.",
          },
          {
            id: "ca-wat-3",
            name: "Waterloo Student House",
            location: "Westmount",
            distance: "1.6 km",
            rent: "₹14,500/month",
            room: "Shared Room",
            rating: "4.3",
            image: "https://i0.wp.com/www.society19.com/ca/wp-content/uploads/sites/2/2018/03/How-To-Organize-Your-Dorm-When-You-Live-In-A-Triple.jpg?fit=768%2C472&ssl=1",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Budget-friendly student housing in Waterloo.",
          },
          {
            id: "ca-wat-4",
            name: "Waterloo Heights",
            location: "Downtown Waterloo",
            distance: "1.3 km",
            rent: "₹22,000/month",
            room: "Studio",
            rating: "4.7",
            image: "https://assets.rentsync.com/srgroup/images/gallery/768/1747839954251_Waterloo_Heights-DeanHoltzPhotography__30___1_.jpg",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Private studio accommodation close to student facilities.",
          },
        ],
      },
    },

    // =====================================================
    // AUSTRALIA
    // =====================================================

    Australia: {
      universities: {
        "University of Melbourne": [
          {
            id: "au-mel-1",
            name: "UniLodge Melbourne Central",
            location: "Melbourne CBD",
            distance: "0.6 km",
            rent: "₹20,000/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://image-tc.galaxy.tf/wijpeg-czob2chavr9h5tdq76chsy5z6/unilodge-melbourne-city-studio-king-single_standard.jpg?crop=0%2C0%2C400%2C300&width=800",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Student accommodation close to the University of Melbourne and CBD.",
          },
          {
            id: "au-mel-2",
            name: "Melbourne Student Village",
            location: "Carlton",
            distance: "0.9 km",
            rent: "₹17,500/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://www.journalstudentliving.com.au/wp-content/uploads/2025/03/GRATTAN-STREET-II-256-3.jpg",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Affordable student accommodation in Carlton.",
          },
          {
            id: "au-mel-3",
            name: "Scape Melbourne",
            location: "Melbourne CBD",
            distance: "1.2 km",
            rent: "₹22,000/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://images.casita.com/uploads/buildings/84530/room/237014/orig/scape-franklin--126774833820230713104103AM.jpeg",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Modern student residence with a wide range of amenities.",
          },
          {
            id: "au-mel-4",
            name: "Melbourne Central Studios",
            location: "CBD",
            distance: "1.5 km",
            rent: "₹25,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/524105970.jpg?k=2ae6ed809f8f6bd8e2d0ffca81e214cb3c0fce7e92c73daf4a5f57a77dd479e6&o=",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Private studio accommodation for students wanting independent living.",
          },
        ],

        "University of Sydney": [
          {
            id: "au-syd-1",
            name: "Sydney Student Village",
            location: "Camperdown",
            distance: "0.5 km",
            rent: "₹21,000/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://www.sydney.edu.au/content/dam/campus-facilities-and-amenities/accommodation/accomm.jpg",
            facilities: ["Wi-Fi", "Laundry", "Gym", "Security"],
            description:
              "Convenient student accommodation close to the University of Sydney.",
          },
          {
            id: "au-syd-2",
            name: "Scape Sydney Central",
            location: "Sydney CBD",
            distance: "1.1 km",
            rent: "₹23,000/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://assets.amberstudent.com/inventories/138095/40a1a30d.jpg",
            facilities: ["Wi-Fi", "Gym", "Study Area", "Security"],
            description:
              "Modern ensuite student accommodation in central Sydney.",
          },
          {
            id: "au-syd-3",
            name: "Sydney Student House",
            location: "Newtown",
            distance: "1.6 km",
            rent: "₹17,000/month",
            room: "Shared Room",
            rating: "4.4",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA2EfUuUyG_hnHHygpxcaVpKnnKOwCoAcfbproH73cxIjtL_7mVbLdNF22&s=10",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Affordable shared accommodation in a popular student area.",
          },
          {
            id: "au-syd-4",
            name: "Sydney Central Studios",
            location: "Sydney CBD",
            distance: "1.8 km",
            rent: "₹26,000/month",
            room: "Studio",
            rating: "4.8",
            image: "https://iglu.com.au/wp-content/uploads/2021/07/SCP-Superior-Landscape-1.jpg",
            facilities: ["Wi-Fi", "Gym", "Cinema", "Security"],
            description:
              "Premium studio accommodation close to Sydney's universities.",
          },
        ],

        "Monash University": [
          {
            id: "au-mon-1",
            name: "Monash Student Village",
            location: "Clayton",
            distance: "0.5 km",
            rent: "₹18,000/month",
            room: "Private Room",
            rating: "4.5",
            image: "https://www.monash.edu/__data/assets/image/0006/4127766/HH-529-bed1.jpg",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Affordable student accommodation close to Monash University.",
          },
          {
            id: "au-mon-2",
            name: "Clayton Student Residence",
            location: "Clayton",
            distance: "0.9 km",
            rent: "₹20,000/month",
            room: "Ensuite Room",
            rating: "4.6",
            image: "https://images.listonce.com.au/custom/m/listings/1-beddoe-avenue-clayton-vic-3168/398/01814398_img_08.jpg?r61WrzGY20k",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Modern ensuite rooms near the Monash campus.",
          },
          {
            id: "au-mon-3",
            name: "Melbourne Student House",
            location: "Clayton",
            distance: "1.4 km",
            rent: "₹15,500/month",
            room: "Shared Room",
            rating: "4.3",
            image: "https://cdn.campuslivingvillages.com/public/Room/3108/Photos/Twin-room-__FocusFillMaxWyIwLjAwIiwiMC4wMCIsMTMwMCwxMzAwXQ.png",
            facilities: ["Wi-Fi", "Kitchen", "Common Room", "Laundry"],
            description:
              "Budget-friendly shared student housing.",
          },
          {
            id: "au-mon-4",
            name: "Monash Heights",
            location: "Melbourne",
            distance: "1.7 km",
            rent: "₹23,000/month",
            room: "Studio",
            rating: "4.7",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpR1Oabv6qEzuHMKLDQvJQEolAPUpJhXS3M6hAlLOu_qGNa_WLkxK794E&s=10",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Private studios suitable for students wanting more independence.",
          },
        ],

        "Australian National University": [
          {
            id: "au-anu-1",
            name: "ANU Student Residence",
            location: "Canberra",
            distance: "0.4 km",
            rent: "₹18,500/month",
            room: "Private Room",
            rating: "4.6",
            image: "https://cdn.universityliving.com/cms/Ajit2gPnPNRQWOkXDV56e88aiPzJxd.webp",
            facilities: ["Wi-Fi", "Laundry", "Study Area", "Security"],
            description:
              "Convenient student accommodation near ANU campus.",
          },
          {
            id: "au-anu-2",
            name: "Canberra Student Village",
            location: "Acton",
            distance: "0.8 km",
            rent: "₹20,500/month",
            room: "Ensuite Room",
            rating: "4.7",
            image: "https://cdn.beststudenthalls.com/media/listing/unilodge-uc-guginya-canberra/311254",
            facilities: ["Wi-Fi", "Gym", "Laundry", "Security"],
            description:
              "Comfortable ensuite accommodation near Canberra's university district.",
          },
          {
            id: "au-anu-3",
            name: "Acton Student House",
            location: "Acton",
            distance: "1.3 km",
            rent: "₹15,000/month",
            room: "Shared Room",
            rating: "4.3",
            image: "https://images.casita.com/uploads/buildings/111652/room/175877/orig/the-stay-club-north-acton--88852858920260218084945AM.jpg",
            facilities: ["Wi-Fi", "Kitchen", "Laundry", "Common Room"],
            description:
              "Affordable shared student accommodation in Acton.",
          },
          {
            id: "au-anu-4",
            name: "Canberra Central Studios",
            location: "Canberra CBD",
            distance: "1.6 km",
            rent: "₹23,500/month",
            room: "Studio",
            rating: "4.8",
            image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/734091925.jpg?k=ba92939cfba6222e790d788ceb31e2e1ad17c3e7a4c2ea7b3d4ca8ce9076b054&o=",
            facilities: ["Wi-Fi", "Gym", "Study Room", "Security"],
            description:
              "Modern private studios close to central Canberra.",
          },
        ],
      },
    },
  }

  // =====================================================
  // UNIVERSITIES FOR SELECTED COUNTRY
  // =====================================================

  const universities = country
    ? Object.keys(accommodationData[country].universities)
    : []

  // =====================================================
  // SEARCH
  // =====================================================

  const handleSearch = (e) => {
    e.preventDefault()

    if (!country || !university) {
      alert("Please select country and university.")
      return
    }

    setSearched(true)
  }

  // =====================================================
  // CURRENT ACCOMMODATIONS
  // =====================================================

  const currentAccommodations =
    country &&
    university &&
    accommodationData[country]?.universities[university]
      ? accommodationData[country].universities[university]
      : []

  // =====================================================
  // SHORTLIST
  // =====================================================

  const toggleShortlist = async (accommodation) => {

  if (!user) {
    alert("Please login first")
    return
  }

  const exists = shortlisted.some(
    (item) => item.id === accommodation.id
  )

  try {

    if (exists) {

      const index = shortlisted.findIndex(
        (item) => item.id === accommodation.id
      )

      const response = await fetch(
        "http://localhost:5000/remove-accommodation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: user.email,
            index
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || "Failed to remove accommodation")
        return
      }

      const updated = shortlisted.filter(
        (_, i) => i !== index
      )

      setShortlisted(updated)

      user.savedAccommodations =
        JSON.stringify(updated)

      localStorage.setItem(
        "globalynUser",
        JSON.stringify(user)
      )

    } else {

      const response = await fetch(
        "http://localhost:5000/save-accommodation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: user.email,
            accommodation
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || "Failed to save accommodation")
        return
      }

      const updated =
        data.accommodations || [
          ...shortlisted,
          accommodation
        ]

      setShortlisted(updated)

      user.savedAccommodations =
        JSON.stringify(updated)

      localStorage.setItem(
        "globalynUser",
        JSON.stringify(user)
      )

    }

  } catch (error) {

    console.error(error)
    alert("Something went wrong")

  }
}

  // =====================================================
  // QUIZ MATCHES
  // =====================================================

  const getQuizMatches = () => {
    let matches = currentAccommodations

    if (budget === "low") {
      matches = matches.filter((item) => {
        const rent = parseInt(item.rent.replace(/[₹,]/g, ""))
        return rent < 18000
      })
    }

    if (budget === "medium") {
      matches = matches.filter((item) => {
        const rent = parseInt(item.rent.replace(/[₹,]/g, ""))
        return rent >= 18000 && rent <= 22000
      })
    }

    if (budget === "high") {
      matches = matches.filter((item) => {
        const rent = parseInt(item.rent.replace(/[₹,]/g, ""))
        return rent > 22000
      })
    }

    if (roomType) {
      matches = matches.filter((item) =>
        item.room.toLowerCase().includes(roomType.toLowerCase())
      )
    }

    return matches
  }

  const handleQuizResults = () => {
    if (!budget || !roomType) {
      alert("Please select your budget and room preference.")
      return
    }

    setShowQuiz(false)

    // Show quiz results as the main accommodation results
    setSearched(true)
  }

  // =====================================================
  // COUNTRY CHANGE
  // =====================================================

  const handleCountryChange = (e) => {
    const value = e.target.value

    setCountry(value)
    setUniversity("")
    setSearched(false)
  }

  // =====================================================
  // UNIVERSITY CHANGE
  // =====================================================

  const handleUniversityChange = (e) => {
    setUniversity(e.target.value)
    setSearched(false)
  }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="min-h-screen bg-[#F3F0EB] px-6 md:px-12 py-12">

      {/* HERO */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl mx-auto"
      >
        <p className="text-[#8B5E3C] font-bold tracking-[0.2em] text-sm">
          STUDENT ACCOMMODATION
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold text-[#3E2723] mt-4">
          Find your home
          <br />
          <span className="text-[#8B5E3C]">
            away from home.
          </span>
        </h1>

        <p className="text-gray-600 text-lg mt-5 max-w-2xl leading-relaxed">
          Search for safe, comfortable and student-friendly
          accommodation near your university.
        </p>
      </motion.div>

      {/* SEARCH BOX */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="
          max-w-6xl
          mx-auto
          mt-10
          bg-white
          rounded-[32px]
          p-6 md:p-8
          shadow-sm
          border border-[#E8E0D8]
        "
      >

        <form onSubmit={handleSearch}>

          <div className="grid md:grid-cols-[1fr_1.5fr_auto] gap-4">

            {/* COUNTRY */}

            <div>
              <label className="block text-sm font-bold text-[#3E2723] mb-2">
                Country
              </label>

              <select
                value={country}
                onChange={handleCountryChange}
                className="
                  w-full
                  px-5
                  py-4
                  rounded-2xl
                  border border-gray-200
                  outline-none
                  focus:border-[#8B5E3C]
                  bg-white
                  text-gray-700
                "
              >
                <option value="">
                  Select country
                </option>

                <option value="UK">
                  United Kingdom
                </option>

                <option value="USA">
                  United States
                </option>

                <option value="Canada">
                  Canada
                </option>

                <option value="Australia">
                  Australia
                </option>

              </select>
            </div>

            {/* UNIVERSITY */}

            <div>
              <label className="block text-sm font-bold text-[#3E2723] mb-2">
                University / College
              </label>

              <select
                value={university}
                onChange={handleUniversityChange}
                disabled={!country}
                className="
                  w-full
                  px-5
                  py-4
                  rounded-2xl
                  border border-gray-200
                  outline-none
                  focus:border-[#8B5E3C]
                  bg-white
                  text-gray-700
                  disabled:bg-gray-100
                  disabled:text-gray-400
                "
              >

                <option value="">
                  {country
                    ? "Select university"
                    : "Select country first"}
                </option>

                {universities.map((uni) => (
                  <option key={uni} value={uni}>
                    {uni}
                  </option>
                ))}

              </select>
            </div>

            {/* SEARCH */}

            <div className="flex items-end">

              <button
                type="submit"
                className="
                  w-full
                  md:w-auto
                  px-8
                  py-4
                  rounded-2xl
                  bg-[#8B5E3C]
                  text-white
                  font-bold
                  hover:bg-[#6F472D]
                  transition
                  shadow-md
                "
              >
                Search
              </button>

            </div>

          </div>

          <p className="text-gray-400 text-sm mt-4">
            Select a country and university to view available student
            accommodations.
          </p>

        </form>

      </motion.div>

      {/* QUIZ CTA */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="
          max-w-6xl
          mx-auto
          mt-6
          bg-[#3E2723]
          rounded-[30px]
          p-7 md:p-8
          text-white
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-5
        "
      >

        <div>

          <p className="text-[#D8B08C] text-sm font-bold tracking-wide">
            NOT SURE WHAT TO CHOOSE?
          </p>

          <h2 className="text-2xl font-bold mt-2">
            Take our accommodation quiz
          </h2>

          <p className="text-white/70 mt-2">
            Tell us your preferences and we'll help you find suitable options.
          </p>

        </div>

        <button
          onClick={() => setShowQuiz(true)}
          className="
            bg-white
            text-[#3E2723]
            px-7
            py-4
            rounded-2xl
            font-bold
            hover:scale-105
            transition
            whitespace-nowrap
          "
        >
          Take Quiz →
        </button>

      </motion.div>

      {/* SEARCH RESULTS */}

      <AnimatePresence>

        {searched && (

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto mt-14"
          >

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">

              <div>

                <p className="text-[#8B5E3C] font-bold text-sm tracking-wide">
                  ACCOMMODATIONS NEAR YOUR UNIVERSITY
                </p>

                <h2 className="text-3xl font-bold text-[#3E2723] mt-2">
                  Recommended stays
                </h2>

                <p className="text-gray-500 mt-2">
                  Showing options near{" "}
                  <span className="font-semibold text-gray-700">
                    {university}
                  </span>
                </p>

              </div>

              <div className="bg-white px-5 py-3 rounded-2xl text-sm font-bold text-[#8B5E3C]">
                {getQuizMatches().length} accommodations found
              </div>

            </div>

            {/* CARDS */}

            <div className="grid md:grid-cols-2 gap-6 mt-8">

              {(budget && roomType
                ? getQuizMatches()
                : currentAccommodations
              ).map((accommodation, index) => {

                const isSaved = shortlisted.some(
                  (item) => item.id === accommodation.id
                )

                return (

                  <motion.div
                    key={accommodation.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1
                    }}
                    whileHover={{ y: -6 }}
                    className="
                      bg-white
                      rounded-[30px]
                      overflow-hidden
                      border border-[#E8E0D8]
                      shadow-sm
                      hover:shadow-xl
                      transition-shadow
                    "
                  >

                    {/* IMAGE / TOP */}

                    <div className="
                      h-48
                      bg-[#F3F0EB]
                      flex
                      items-center
                      justify-center
                      relative
                    ">

                      <img
  src={accommodation.image}
  alt={accommodation.name}
  className="w-full h-full object-cover"
/>

                      <button
                        onClick={() =>
                          toggleShortlist(accommodation)
                        }
                        className={`
                          absolute
                          top-5
                          right-5
                          w-11
                          h-11
                          rounded-full
                          flex
                          items-center
                          justify-center
                          text-xl
                          transition
                          ${
                            isSaved
                              ? "bg-[#8B5E3C] text-white"
                              : "bg-white text-[#8B5E3C]"
                          }
                        `}
                      >
                        {isSaved ? "♥" : "♡"}
                      </button>

                    </div>

                    {/* BASIC DETAILS ONLY */}

                    <div className="p-7">

                      <h3 className="text-2xl font-bold text-[#3E2723]">
                        {accommodation.name}
                      </h3>

                      <p className="text-gray-500 mt-3">
                        📍 {accommodation.location}
                      </p>

                      <button
                        onClick={() =>
                          setSelectedAccommodation(accommodation)
                        }
                        className="
                          w-full
                          mt-7
                          px-5
                          py-4
                          rounded-2xl
                          bg-[#8B5E3C]
                          text-white
                          font-bold
                          hover:bg-[#6F472D]
                          transition
                        "
                      >
                        View Details
                      </button>

                    </div>

                  </motion.div>

                )
              })}

            </div>

            {/* NO MATCH */}

            {(budget && roomType
              ? getQuizMatches()
              : currentAccommodations
            ).length === 0 && (

              <div className="
                bg-white
                rounded-[30px]
                p-10
                text-center
                mt-8
              ">

                <p className="text-4xl">
                  😕
                </p>

                <h3 className="text-2xl font-bold text-[#3E2723] mt-4">
                  No exact matches found
                </h3>

                <p className="text-gray-500 mt-2">
                  Try changing your budget or room preference.
                </p>

              </div>

            )}

          </motion.div>

        )}

      </AnimatePresence>

      {/* SHORTLIST */}

      <AnimatePresence>

        {shortlisted.length > 0 && (

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              max-w-6xl
              mx-auto
              mt-10
              bg-white
              rounded-[28px]
              p-6
              border border-[#E8E0D8]
              flex
              items-center
              justify-between
              gap-5
            "
          >

            <div>

              <p className="text-[#8B5E3C] text-sm font-bold">
                YOUR SHORTLIST
              </p>

              <h3 className="text-xl font-bold text-[#3E2723] mt-1">
                {shortlisted.length} accommodation
                {shortlisted.length > 1 ? "s" : ""} saved
              </h3>

            </div>

            <span className="text-3xl">
              ♥
            </span>

          </motion.div>

        )}

      </AnimatePresence>

      {/* =====================================================
          VIEW DETAILS MODAL
      ===================================================== */}

      <AnimatePresence>

        {selectedAccommodation && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              bg-black/50
              flex
              items-center
              justify-center
              z-50
              p-5
            "
            onClick={() => setSelectedAccommodation(null)}
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 20
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              onClick={(e) => e.stopPropagation()}
              className="
                bg-white
                rounded-[32px]
                max-w-2xl
                w-full
                max-h-[90vh]
                overflow-y-auto
                shadow-2xl
              "
            >

              {/* MODAL IMAGE */}

              <div className="
                h-56
                bg-[#F3F0EB]
                flex
                items-center
                justify-center
                relative
              ">

                <img
  src={selectedAccommodation.image}
  alt={selectedAccommodation.name}
  className="w-full h-full object-cover"
/>

                <button
                  onClick={() =>
                    setSelectedAccommodation(null)
                  }
                  className="
                    absolute
                    top-5
                    right-5
                    w-11
                    h-11
                    rounded-full
                    bg-white
                    text-gray-500
                    text-2xl
                  "
                >
                  ×
                </button>

              </div>

              <div className="p-8">

                <p className="text-[#8B5E3C] font-bold text-sm tracking-wide">
                  ACCOMMODATION DETAILS
                </p>

                <h2 className="
                  text-3xl
                  md:text-4xl
                  font-extrabold
                  text-[#3E2723]
                  mt-2
                ">
                  {selectedAccommodation.name}
                </h2>

                <p className="text-gray-500 mt-3">
                  📍 {selectedAccommodation.location}
                </p>

                {/* STATS */}

                <div className="
                  grid
                  grid-cols-1
                  sm:grid-cols-3
                  gap-3
                  mt-7
                ">

                  <div className="bg-[#F8F5F1] rounded-2xl p-4">

                    <p className="text-xs text-gray-400">
                      Distance
                    </p>

                    <p className="font-bold text-[#3E2723] mt-1">
                      {selectedAccommodation.distance}
                    </p>

                  </div>

                  <div className="bg-[#F8F5F1] rounded-2xl p-4">

                    <p className="text-xs text-gray-400">
                      Monthly Rent
                    </p>

                    <p className="font-bold text-[#3E2723] mt-1">
                      {selectedAccommodation.rent}
                    </p>

                  </div>

                  <div className="bg-[#F8F5F1] rounded-2xl p-4">

                    <p className="text-xs text-gray-400">
                      Rating
                    </p>

                    <p className="font-bold text-[#3E2723] mt-1">
                      ⭐ {selectedAccommodation.rating}
                    </p>

                  </div>

                </div>

                {/* ROOM */}

                <div className="mt-6">

                  <p className="text-sm text-gray-400">
                    Room Type
                  </p>

                  <span className="
                    inline-flex
                    mt-2
                    px-4
                    py-2
                    rounded-full
                    bg-[#EFE6DD]
                    text-[#8B5E3C]
                    font-bold
                  ">
                    {selectedAccommodation.room}
                  </span>

                </div>

                {/* FACILITIES */}

                <div className="mt-6">

                  <p className="text-sm text-gray-400">
                    Facilities
                  </p>

                  <div className="
                    flex
                    flex-wrap
                    gap-2
                    mt-3
                  ">

                    {selectedAccommodation.facilities.map(
                      (facility) => (

                        <span
                          key={facility}
                          className="
                            px-3
                            py-2
                            rounded-full
                            bg-gray-50
                            text-gray-600
                            text-sm
                          "
                        >
                          {facility}
                        </span>

                      )
                    )}

                  </div>

                </div>

                {/* DESCRIPTION */}

                <div className="mt-7">

                  <p className="text-sm text-gray-400">
                    About this accommodation
                  </p>

                  <p className="
                    text-gray-600
                    leading-relaxed
                    mt-2
                  ">
                    {selectedAccommodation.description}
                  </p>

                </div>

                <button
                  onClick={() =>
                    setSelectedAccommodation(null)
                  }
                  className="
                    w-full
                    mt-8
                    py-4
                    rounded-2xl
                    bg-[#8B5E3C]
                    text-white
                    font-bold
                    hover:bg-[#6F472D]
                    transition
                  "
                >
                  Close
                </button>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

      {/* =====================================================
          QUIZ MODAL
      ===================================================== */}

      <AnimatePresence>

        {showQuiz && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              bg-black/50
              flex
              items-center
              justify-center
              z-50
              p-5
            "
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 20
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              className="
                bg-white
                rounded-[32px]
                p-8
                max-w-lg
                w-full
                shadow-2xl
              "
            >

              <div className="
                flex
                justify-between
                items-start
              ">

                <div>

                  <p className="text-[#8B5E3C] font-bold text-sm">
                    ACCOMMODATION QUIZ
                  </p>

                  <h2 className="
                    text-3xl
                    font-bold
                    text-[#3E2723]
                    mt-2
                  ">
                    Find your ideal stay
                  </h2>

                </div>

                <button
                  onClick={() => setShowQuiz(false)}
                  className="
                    text-gray-400
                    text-2xl
                  "
                >
                  ×
                </button>

              </div>

              {/* BUDGET */}

              <div className="mt-8">

                <label className="font-bold text-[#3E2723]">
                  Monthly budget
                </label>

                <select
                  value={budget}
                  onChange={(e) =>
                    setBudget(e.target.value)
                  }
                  className="
                    w-full
                    mt-3
                    px-5
                    py-4
                    rounded-2xl
                    border border-gray-200
                    outline-none
                    focus:border-[#8B5E3C]
                  "
                >

                  <option value="">
                    Select budget
                  </option>

                  <option value="low">
                    Below ₹18,000
                  </option>

                  <option value="medium">
                    ₹18,000 - ₹22,000
                  </option>

                  <option value="high">
                    Above ₹22,000
                  </option>

                </select>

              </div>

              {/* ROOM */}

              <div className="mt-6">

                <label className="font-bold text-[#3E2723]">
                  Room preference
                </label>

                <div className="
                  grid
                  grid-cols-3
                  gap-3
                  mt-3
                ">

                  {["Shared", "Private", "Studio"].map(
                    (type) => (

                      <button
                        key={type}
                        onClick={() =>
                          setRoomType(type)
                        }
                        className={`
                          py-3
                          rounded-xl
                          font-semibold
                          border
                          transition
                          ${
                            roomType === type
                              ? "bg-[#8B5E3C] text-white border-[#8B5E3C]"
                              : "bg-white text-gray-600 border-gray-200"
                          }
                        `}
                      >
                        {type}
                      </button>

                    )
                  )}

                </div>

              </div>

              {/* SHOW MATCHES */}

              <button
                onClick={handleQuizResults}
                className="
                  w-full
                  mt-8
                  bg-[#8B5E3C]
                  text-white
                  py-4
                  rounded-2xl
                  font-bold
                  hover:bg-[#6F472D]
                  transition
                "
              >
                Show My Matches →
              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>
  )
}

export default Accommodations