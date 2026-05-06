import React from 'react';
import Card from './Card';
import Button from './Button';

const ListingCard = ({ listing, compact = false, onRequest }) => {
  const title = listing.title || listing.name || 'Untitled Harvest';
  const category = listing.category || 'FOOD';
  const quantity = listing.quantity || '0';
  const unit = listing.unit || '';
  const timeRemaining = listing.timeRemaining || (listing.expiry ? 'Limited' : '');
  const donor = listing.donor || listing.donorName || 'Community Member';
  const distance = listing.distance || '0';
  const image = listing.image;
  const status = listing.status || 'Available';

  const statusColors = {
    Available: 'bg-green-100 text-green-800 border-green-200',
    available: 'bg-green-100 text-green-800 border-green-200',
    Requested: 'bg-orange-100 text-orange-800 border-orange-200',
    requested: 'bg-orange-100 text-orange-800 border-orange-200',
    'Picked Up': 'bg-gray-100 text-gray-800 border-gray-200',
  };

  const getIcon = (cat) => {
    const c = cat.toUpperCase();
    if (c.includes('BAKERY')) return '🥐';
    if (c.includes('VEGGIE')) return '🥬';
    if (c.includes('PREPARED')) return '🍲';
    if (c.includes('GRAIN')) return '🌾';
    return '🥗';
  };

  const renderImage = () => {
    if (image) {
      return <img src={image} alt={title} className={`${compact ? 'w-16 h-16' : 'w-24 h-24'} rounded-xl object-cover mr-4`} />;
    }
    return (
      <div className={`${compact ? 'w-16 h-16 text-3xl' : 'w-24 h-24 text-5xl'} rounded-xl bg-reserve-cream flex items-center justify-center mr-4 border border-reserve-green/10 shadow-inner`}>
        {getIcon(category)}
      </div>
    );
  };

  if (compact) {
    return (
      <Card hoverEffect className="flex items-center p-4">
        {renderImage()}
        <div className="flex-1">
          <h4 className="font-medium text-reserve-dark text-sm leading-tight">{title}</h4>
          <p className="text-xs text-reserve-red flex items-center mt-1">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {timeRemaining ? `Expiring in ${timeRemaining}` : 'Fresh Harvest'}
          </p>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <span className="text-[10px] font-bold tracking-wider uppercase text-reserve-gray mb-1">Status</span>
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusColors[status] || statusColors.Available}`}>
            {status.toUpperCase()}
          </span>
        </div>
      </Card>
    );
  }

  return (
    <Card hoverEffect className="flex p-4 items-center">
      {renderImage()}
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <span className="text-[10px] font-bold tracking-wider uppercase text-reserve-gray">
            {category} • {quantity} {unit}
          </span>
          <span className="text-xs font-bold text-reserve-red flex items-center">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {timeRemaining ? `${timeRemaining} left` : 'Fresh'}
          </span>
        </div>
        <h3 className="text-lg font-serif text-reserve-dark mb-1 leading-tight">{title}</h3>
        <div className="flex flex-col gap-1">
          <p className="text-xs text-reserve-gray flex items-center">
            <svg className="w-3.5 h-3.5 mr-1 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            {donor}
          </p>
          <p className="text-[10px] text-reserve-dark font-bold flex items-center opacity-70">
            <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {distance} mi away
          </p>
        </div>
      </div>
      <div className="ml-4 shrink-0">
        <Button variant="primary" size="sm" onClick={onRequest}>REQUEST</Button>
      </div>
    </Card>
  );
};

export default ListingCard;
