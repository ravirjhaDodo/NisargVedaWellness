import Header from '../Header';

export default function HeaderExample() {
  return <Header onBookNowClick={() => console.log('Book Now clicked')} />;
}
