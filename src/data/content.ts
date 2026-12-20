export type Facility = { title: string; description: string; image: string; alt: string };
export const facilities: Facility[] = [
  { title: "Strength Training Area", description: "Power racks, plate-loaded machines and lifting platforms for serious progressive training.", image: "/images/facility-strength.jpg", alt: "Strength training area with racks and weight plates" },
  { title: "Cardio Zone", description: "Treadmills, bikes and rowers with space to build your engine at your own pace.", image: "/images/facility-cardio.jpg", alt: "Athlete running during a cardio session" },
  { title: "Free Weights", description: "A full dumbbell run and benches, organised and re-racked so your set starts on time.", image: "/images/dumbbell-rack.jpg", alt: "Rows of dumbbells on a rack in the free weights area" },
  { title: "Functional Training", description: "Battle ropes, sled space and open floor for athletic, full-body conditioning work.", image: "/images/facility-functional.jpg", alt: "Athlete training with battle ropes in the functional area" },
  { title: "Locker Rooms", description: "Clean changing rooms with secure lockers and showers, maintained throughout the day.", image: "/images/facility-locker.jpg", alt: "Clean, bright gym interior near the changing facilities" },
  { title: "Group Training Studio", description: "Coach-led group sessions on mats — energy, structure and accountability in every class.", image: "/images/facility-group.jpg", alt: "Group training session on exercise mats in the studio" },
];

export type Program = {
  id: string; title: string; description: string; difficulty: "Beginner" | "All levels" | "Intermediate" | "Advanced";
  image: string; alt: string; included: string[]; whoFor: string;
};
export const programs: Program[] = [
  { id: "strength-training", title: "Strength Training", description: "Barbell-first coaching built around the squat, bench, deadlift and press.", difficulty: "Intermediate", image: "/images/program-strength.jpg", alt: "Hands gripping a loaded barbell before a deadlift", included: ["Technique coaching on the main lifts", "Progressive weekly loading plan", "Spotting and safety setup guidance"], whoFor: "Lifters who want measurable strength gains with safe, coached technique." },
  { id: "weight-loss", title: "Weight Loss", description: "Sustainable fat-loss training combining resistance work and conditioning.", difficulty: "All levels", image: "/images/program-weightloss.jpg", alt: "Member doing core exercises on a mat", included: ["Full-body resistance sessions", "Conditioning finishers scaled to you", "Habit and consistency check-ins"], whoFor: "Anyone who wants steady, sustainable fat loss without crash routines." },
  { id: "muscle-building", title: "Muscle Building", description: "Hypertrophy-focused splits with volume tracking and progressive overload.", difficulty: "Intermediate", image: "/images/program-muscle.jpg", alt: "Athlete selecting dumbbells for a muscle-building session", included: ["Push / pull / legs programming", "Volume and progression tracking", "Exercise selection for weak points"], whoFor: "Members chasing visible muscle gain with a structured split." },
  { id: "personal-training", title: "Personal Training", description: "One-to-one coaching, a plan built around you, and full accountability.", difficulty: "All levels", image: "/images/program-personal.jpg", alt: "Member training on a cable machine with coaching", included: ["Individual assessment and goal setting", "Fully personalised program", "Session-by-session form coaching"], whoFor: "Anyone who wants maximum guidance, faster progress, or a safe return after a break." },
  { id: "functional-fitness", title: "Functional Fitness", description: "Athletic conditioning — ropes, carries, sleds and bodyweight strength.", difficulty: "Advanced", image: "/images/program-functional.jpg", alt: "Athlete preparing to lift a barbell in functional training", included: ["High-intensity conditioning circuits", "Mobility and movement quality work", "Team-style training energy"], whoFor: "Experienced members who want athletic performance and conditioning." },
  { id: "beginner-fitness", title: "Beginner Fitness", description: "Start from zero with friendly coaching, simple movements and zero judgement.", difficulty: "Beginner", image: "/images/program-beginner.jpg", alt: "Light dumbbells and resistance bands for beginner training", included: ["Machine and free-weight orientation", "Simple full-body starter plan", "Confidence-building coaching cues"], whoFor: "Complete beginners taking their first steps into training." },
];

export type Trainer = { name: string; specialty: string; bio: string; image: string; alt: string };
export const trainers: Trainer[] = [
  { name: "Ahmed Raza", specialty: "Strength & Conditioning", bio: "Coaches the main barbell lifts with a focus on technique, patience and steady progression.", image: "/images/trainer-1.jpg", alt: "Portrait of a strength and conditioning coach" },
  { name: "Sara Khan", specialty: "Weight Loss Coaching", bio: "Builds sustainable routines for busy members — realistic training, honest accountability.", image: "/images/trainer-2.jpg", alt: "Coach preparing to lift a barbell" },
  { name: "Bilal Hussain", specialty: "Muscle Building", bio: "Hypertrophy programming and nutrition habits for members who want visible, earned muscle.", image: "/images/trainer-3.jpg", alt: "Athlete performing pull-ups" },
  { name: "Ayesha Malik", specialty: "Beginner & Functional Fitness", bio: "Welcomes first-time members and turns nervous beginners into confident regulars.", image: "/images/trainer-4.jpg", alt: "Coach setting up a barbell squat" },
];

export type Plan = { id: string; name: string; price: number; recommended?: boolean; benefits: string[] };
export const plans: Plan[] = [
  { id: "basic", name: "Basic", price: 3500, benefits: ["Full gym access", "Standard equipment", "Monthly membership", "Locker room access"] },
  { id: "standard", name: "Standard", price: 5500, recommended: true, benefits: ["Full gym access", "Group training sessions", "Fitness orientation", "Locker room access"] },
  { id: "premium", name: "Premium", price: 9000, benefits: ["Full gym access", "Personal training consultation", "Additional coaching benefits", "Priority class booking"] },
];

export const gallery = [
  { src: "/images/hero-deadlift.jpg", alt: "Athlete deadlifting a loaded barbell", caption: "Deadlift platform" },
  { src: "/images/gym-interior.jpg", alt: "The main training floor with benches and racks", caption: "The training floor" },
  { src: "/images/dumbbell-rack.jpg", alt: "Dumbbell rack in the free weights area", caption: "Free weights" },
  { src: "/images/gallery-squat.jpg", alt: "Member squatting with a barbell in a rack", caption: "Squat racks" },
  { src: "/images/facility-functional.jpg", alt: "Battle ropes training in the functional area", caption: "Functional zone" },
  { src: "/images/facility-group.jpg", alt: "Group session training on mats", caption: "Group studio" },
  { src: "/images/gallery-legpress.jpg", alt: "Member using the leg press machine", caption: "Leg day" },
  { src: "/images/gallery-rack.jpg", alt: "Power rack and dumbbells in low light", caption: "After hours" },
];

export const testimonials = [
  { name: "Hamza T.", rating: 5, review: "The coaching cues alone are worth it. My deadlift form finally feels safe and the weight keeps moving up." },
  { name: "Fatima N.", rating: 5, review: "As a beginner I expected to feel lost. Instead the trainers built me a simple plan and checked on me every session." },
  { name: "Usman K.", rating: 4, review: "Clean floor, equipment is always racked, and the evening group sessions keep me consistent after work." },
];

export const faqs = [
  { q: "What should I bring on my first visit?", a: "Comfortable training clothes, indoor sports shoes, a water bottle and a small towel. Lockers are available in the changing rooms — bring your own padlock if you prefer." },
  { q: "Do you offer beginner programs?", a: "Yes. Beginner Fitness starts with a full orientation and a simple full-body plan, coached at your pace with no judgement." },
  { q: "Can I book a trial session?", a: "Yes — request a free trial using the form on this page or call us. A coach will walk you through the floor and a starter session." },
  { q: "Are personal trainers available?", a: "Yes, one-to-one personal training is available, including a consultation included with the Premium membership." },
  { q: "What membership options are available?", a: "Basic, Standard and Premium monthly plans. Standard adds group sessions and orientation; Premium adds personal training consultation and extra coaching benefits." },
  { q: "Can I cancel my membership?", a: "Memberships are monthly with no long lock-in on the demo plans shown here. Speak to the front desk and we will explain the current terms before you join." },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
];
