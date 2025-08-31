import { assets } from "../assets/assets";

const Testimonial = () => {
  const dummyTestimonialData = [
    {
      image:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
      name: "John Doe",
      title: "Marketing Director, TechCorp",
      content:
        "FlowAI has completely changed our content strategy. It delivers creative, engaging text in minutes and frees our team to focus on big-picture ideas.",
      rating: 4,
    },
    {
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
      name: "Jane Smith",
      title: "Content Creator, MediaHouse",
      content:
        "Using FlowAI feels like having a 24/7 creative partner. It's fast, reliable, and makes content creation fun instead of stressful.",
      rating: 5,
    },
    {
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
      name: "David Lee",
      title: "Content Writer, StartUpHub",
      content:
        "From blogs to marketing copy, FlowAI nails it every single time. It’s a must-have tool for any creator or business.",
      rating: 5,
    },
  ];

  return (
    <div className="px-4 sm:px-20 xl:px-32 py-24">
      <div className="text-center">
        <h2 className="text-cyan-400 text-[42px] font-semibold">
          Loved by Creators
        </h2>
        <p className="text-gray-400 max-w-lg mx-auto">
          Don’t just take our word for it—see how creators and teams are using
          FlowAI to supercharge their content.
        </p>
      </div>
      <div className="flex flex-wrap mt-10 justify-center">
        {dummyTestimonialData.map((testimonial, index) => (
          <div
            key={index}
            className="p-8 m-4 max-w-xs rounded-lg bg-[#0f172a] shadow-lg border border-gray-800 hover:-translate-y-1 transition duration-300 cursor-pointer"
          >
            {/* Stars */}
            <div className="flex items-center gap-1">
              {Array(5)
                .fill(0)
                .map((_, starIndex) => (
                  <img
                    key={starIndex}
                    src={
                      starIndex < testimonial.rating
                        ? assets.star_icon
                        : assets.star_dull_icon
                    }
                    alt="star"
                    className="w-4 h-4 filter"
                    style={{
                      filter:
                        starIndex < testimonial.rating
                          ? "invert(61%) sepia(94%) saturate(399%) hue-rotate(142deg) brightness(95%) contrast(92%)" // makes star cyan-400
                          : "invert(40%) sepia(9%) saturate(91%) hue-rotate(180deg) brightness(90%) contrast(85%)",
                    }}
                  />
                ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-gray-300 text-sm my-5 italic leading-relaxed">
              “{testimonial.content}”
            </p>
            <hr className="mb-5 border-gray-700" />

            {/* User Info */}
            <div className="flex items-center gap-4">
              <img
                src={testimonial.image}
                className="w-12 h-12 object-cover rounded-full ring-2 ring-cyan-400"
                alt={testimonial.name}
              />
              <div className="text-sm text-gray-300">
                <h3 className="font-medium text-white">{testimonial.name}</h3>
                <p className="text-xs text-gray-400">{testimonial.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
