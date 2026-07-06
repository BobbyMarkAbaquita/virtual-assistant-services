export default function Hero() {
    return(
<section className="py-20 px-10 bg-white">
  <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
    My Services
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

    <div className="bg-gray-100 p-8 rounded-xl shadow">
      <h3 className="text-2xl font-bold mb-3">
        Administrative Support
      </h3>

      <p className="text-gray-600">
        Managing schedules, documents, and daily business tasks efficiently.
      </p>
    </div>

    <div className="bg-gray-100 p-8 rounded-xl shadow">
      <h3 className="text-2xl font-bold mb-3">
        Email Management
      </h3>

      <p className="text-gray-600">
        Organizing inboxes, replying to emails, and maintaining communication.
      </p>
    </div>

    <div className="bg-gray-100 p-8 rounded-xl shadow">
      <h3 className="text-2xl font-bold mb-3">
        Data Entry
      </h3>

      <p className="text-gray-600">
        Accurate data encoding and spreadsheet management.
      </p>
    </div>

    <div className="bg-gray-100 p-8 rounded-xl shadow">
      <h3 className="text-2xl font-bold mb-3">
        Social Media Management
      </h3>

      <p className="text-gray-600">
        Creating posts, scheduling content, and engaging with audiences.
      </p>
    </div>

    <div className="bg-gray-100 p-8 rounded-xl shadow">
      <h3 className="text-2xl font-bold mb-3">
        Customer Support
      </h3>

      <p className="text-gray-600">
        Providing professional chat and email support for customers.
      </p>
    </div>

    <div className="bg-gray-100 p-8 rounded-xl shadow">
      <h3 className="text-2xl font-bold mb-3">
        Research
      </h3>

      <p className="text-gray-600">
        Conducting online research and preparing reports for business needs.
      </p>
    </div>

  </div>
</section>
    );
}