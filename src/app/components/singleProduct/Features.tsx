type FeatureItem = {
  title: string;
  desc: string;
};

type FeaturesProps = {
  data: FeatureItem[];
};

function Features({ data }: FeaturesProps) {
  return (
    <div>
      {data.map((feature, index) => (
        <div key={index} className="mb-4">
          <h3 className="font-roboto font-semibold text-primary max-2xl:text-base">{feature.title}</h3>
          <p className="text-gray-600 text-base max-w-3xl max-2xl:text-base">{feature.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default Features;
