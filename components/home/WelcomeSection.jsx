import SectionHeading from "../shared/SectionHeading";
import WelcomeCard from "./WelcomeCard";

/* Welcome-sektion */
export default function WelcomeSection() {
  return (
    <section className="py-12 px-6 bg-[url(/assets/bg/pattern_small.jpg)]">
      {/* Sektionsoverskrift */}
      <SectionHeading title="Welcome In Nightclub" />

      {/* Welcome-kort */}
      <div className="grid grid-cols-1 gap-6 mt-14 lg:grid-cols-3 lg:max-w-6xl lg:mx-auto">
        <WelcomeCard
          title="Night Club"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora impedit ex dolores ad deserunt officia. Numquam reprehenderit debitis minima corrupti, minus cumque animi. Obcaecati tenetur, labore tempora a tempore delectus."
          imageSrc="/assets/content-img/thumb1.jpg"
          imageAlt="Set dining table with food and drinks"
          width={370}
          height={474}
          iconSrc="/assets/icon/favicon.png"
        />

        <WelcomeCard
          title="Restaurant"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora impedit ex dolores ad deserunt officia. Numquam reprehenderit debitis minima corrupti, minus cumque animi. Obcaecati tenetur, labore tempora a tempore delectus."
          imageSrc="/assets/content-img/reastaurant_1.jpg"
          imageAlt="Waiter serving food"
          width={370}
          height={474}
          iconSrc="/assets/icon/serving-dish.svg"
        />

        <WelcomeCard
          title="Bar"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora impedit ex dolores ad deserunt officia. Numquam reprehenderit debitis minima corrupti, minus cumque animi. Obcaecati tenetur, labore tempora a tempore delectus."
          imageSrc="/assets/content-img/thumb2.jpg"
          imageAlt="People at a nightclub bar"
          width={370}
          height={474}
          iconSrc="/assets/icon/bar.svg"
        />
      </div>
    </section>
  );
}
