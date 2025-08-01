import { useHistoricLogic } from "./useHistoricLogic";
import { Spinner } from "./Spinner";
import { DateRange } from "./DateRange";
import { Navigation } from "./Navigation";
import { Slider } from "./Slider";
import { EventDots } from "./EventDots";

export default function MainPage() {
  const logic = useHistoricLogic();

  return (
    <main className='main'>
      <section className='historic-dates'>
        <h1 className='historic-dates__heading'>Исторические даты</h1>

        <DateRange {...logic} />
        <Spinner {...logic} />
        <Navigation {...logic} />
        <Slider {...logic} />
        <EventDots {...logic} />
      </section>
    </main>
  );
}

