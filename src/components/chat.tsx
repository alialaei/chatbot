import { format, isToday, isYesterday } from "date-fns";

export default function Chat({ chat }: any) {
  return (
    <div>
      {chat.map((message: any) => (
        <div
          key={message.id}
          className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"} m-5`}
        >
          <div
            className={`${
              message.sender === "me" ? "bg-green-100" : "bg-gray-200"
            } text-gray-900 px-4 py-2 rounded-2xl max-w-[60%] text-left`}
          >
            <p className="m-0">{message.text}</p>
            <div className="text-xs text-gray-500 mt-1 text-right">
              <span>{message.sender}</span> |{" "}
              <span>
                {(() => {
                  let date = new Date(message.date);
                  if (typeof date === "string") {
                    date = new Date(date);
                  }
                  if (isToday(date)) {
                    return `Today - ${format(date, "HH:mm")}`;
                  }
                  if (isYesterday(date)) {
                    return `Yesterday - ${format(date, "HH:mm")}`;
                  }
                  return `${format(date, "dd MMM")} - ${format(date, "HH:mm")}`;
                })()}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
