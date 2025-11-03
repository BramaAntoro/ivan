const testimonials = [
  {
    name: 'Client A',
    title: 'CEO of Company X',
    quote: 'Working with them was a fantastic experience. The quality of work exceeded our expectations and was delivered right on time.',
  },
  {
    name: 'Client B',
    title: 'Project Manager at Agency Y',
    quote: 'A true professional. Their design sense is impeccable, and they are a great communicator. Highly recommended!',
  },
  {
    name: 'Client C',
    title: 'Startup Founder',
    quote: 'The final product was stunning and has received amazing feedback from our users. I would not hesitate to work with them again.',
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">What My Clients Say</h2>
        <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-8 pb-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex-shrink-0 w-80 md:w-auto bg-white p-8 rounded-lg shadow-lg">
              <p className="text-gray-600 italic mb-4">{testimonial.quote}</p>
              <p className="text-right font-bold">- {testimonial.name}</p>
              <p className="text-right text-sm text-gray-500">{testimonial.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
