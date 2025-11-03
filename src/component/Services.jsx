import { FaCamera, FaVideo, FaMagic } from 'react-icons/fa';

const services = [
  {
    title: 'Fotografer',
    icon: <FaCamera className="text-4xl mx-auto mb-4" />,
  },
  {
    title: 'Videografer',
    icon: <FaVideo className="text-4xl mx-auto mb-4" />,
  },
  {
    title: 'Editing (Foto dan Video)',
    icon: <FaMagic className="text-4xl mx-auto mb-4" />,
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-20 px-4 bg-gray-100">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center transform hover:scale-105 transition-transform duration-300">
              {service.icon}
              <h3 className="text-xl font-bold">{service.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
