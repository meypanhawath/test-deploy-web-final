import { useSearchParams } from "react-router-dom";

export default function SetupTemplate() {
  const [searchParams] = useSearchParams();
  const templateId = searchParams.get("id");

  return (
    <div className="p-10 pt-50">
      <h1 className="text-3xl font-bold">Template ID: {templateId}</h1>
        <h2>Template Title: {}</h2>
      {/* You can fetch or display the corresponding template data here */}
    </div>
  );
}
