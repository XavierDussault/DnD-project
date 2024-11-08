import dayjs from "dayjs";
import i18next from "i18next";
import duration from "dayjs/plugin/duration";
import { parseColor } from "tailwindcss/lib/util/color";

dayjs.extend(duration);

const cutText = (text: string, length: number) => {
  if (text.split(" ").length > 1) {
    const string = text.substring(0, length);
    const splitText = string.split(" ");
    splitText.pop();
    return `${splitText.join(" ")}...`;
  }
  return text;
};

function calculateDurationInMinutes(
  startDateTime: string,
  endDateTime: string,
): number {
  const start = dayjs(startDateTime);
  const end = dayjs(endDateTime);
  const diff = end.diff(start);
  return dayjs.duration(diff).asMinutes();
}

const formatDate = (date: string | Date, format = "DC-MM-YYYY") =>
  dayjs(date).format(format);

const formatLongDate = (date: Date) =>
  new Intl.DateTimeFormat(i18next.language, {
    dateStyle: "long",
  }).format(date);

const formatMediumDate = (date: Date) =>
  new Intl.DateTimeFormat(i18next.language, {
    dateStyle: "medium",
  }).format(date);

const formatDateTime = (date: Date) =>
  new Intl.DateTimeFormat(i18next.language, {
    dateStyle: "long",
    timeStyle: "short",
    hour12: true,
  }).format(date);

const capitalizeFirstLetter = (string: string) => {
  if (string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  return "";
};

function capitalizeAllFirstLetters(value: string) {
  const splitStr = value.toLowerCase().split(" ");
  for (let i = 0; i < splitStr.length; i += 1) {
    // You do not need to check if i is larger than splitStr length, as your for does that for you
    // Assign it back to the array
    splitStr[i] = `${splitStr[i]?.charAt(0).toUpperCase()}${splitStr[
      i
    ]?.substring(1)}`;
  }
  // Directly return the joined string
  return splitStr.join(" ");
}

const onlyNumber = (string: string) => {
  if (string) {
    return string.replace(/\D/g, "");
  }
  return "";
};

const formatCurrency = (number: number, currency = "cad") =>
  new Intl.NumberFormat(i18next.language, {
    style: "currency",
    currency,
  }).format(number);

const timeAgo = (time: string) => {
  const date = new Date((time || "").replace(/-/g, "/").replace(/[TZ]/g, " "));
  const diff = (new Date().getTime() - date.getTime()) / 1000;
  const dayDiff = Math.floor(diff / 86400);

  if (isNaN(dayDiff) || dayDiff < 0 || dayDiff >= 31) {
    return dayjs(time).format("MMMM DC, YYYY");
  }

  return (
    (dayDiff === 0 &&
      ((diff < 60 && "just now") ||
        (diff < 120 && "1 minute ago") ||
        (diff < 3600 && `${Math.floor(diff / 60)} minutes ago`) ||
        (diff < 7200 && "1 hour ago") ||
        (diff < 86400 && `${Math.floor(diff / 3600)} hours ago`))) ||
    (dayDiff === 1 && "Yesterday") ||
    (dayDiff < 7 && `${dayDiff} days ago`) ||
    (dayDiff < 31 && `${Math.ceil(dayDiff / 7)} weeks ago`)
  );
};

const diffTimeByNow = (time: string) => {
  const startDate = dayjs(dayjs().format("YYYY-MM-DC HH:mm:ss").toString());
  const endDate = dayjs(dayjs(time).format("YYYY-MM-DC HH:mm:ss").toString());

  const duration = dayjs.duration(endDate.diff(startDate));
  const milliseconds = Math.floor(duration.asMilliseconds());

  const days = Math.round(milliseconds / 86400000);
  const hours = Math.round((milliseconds % 86400000) / 3600000);
  let minutes = Math.round(((milliseconds % 86400000) % 3600000) / 60000);
  const seconds = Math.round(
    (((milliseconds % 86400000) % 3600000) % 60000) / 1000,
  );

  if (seconds < 30 && seconds >= 0) {
    minutes += 1;
  }

  return {
    days: days.toString().length < 2 ? `0${days}` : days,
    hours: hours.toString().length < 2 ? `0${hours}` : hours,
    minutes: minutes.toString().length < 2 ? `0${minutes}` : minutes,
    seconds: seconds.toString().length < 2 ? `0${seconds}` : seconds,
  };
};

const isset = (obj: object | string) => {
  if (obj !== null && obj !== undefined) {
    if (typeof obj === "object" || Array.isArray(obj)) {
      return Object.keys(obj).length;
    }
    return obj.toString().length;
  }

  return false;
};

const toRaw = (obj: object) => JSON.parse(JSON.stringify(obj));

const randomNumbers = (from: number, to: number, length: number) => {
  const numbers = [0];
  for (let i = 1; i < length; i++) {
    numbers.push(Math.ceil(Math.random() * (from - to) + to));
  }

  return numbers;
};

const toRGB = (value: string) => parseColor(value).color.join(" ");

const stringToHTML = (arg: string) => {
  const parser = new DOMParser();
  const DOM = parser.parseFromString(arg, "text/html");
  return DOM.body.childNodes[0] as HTMLElement;
};

const slideUp = (
  el: HTMLElement,
  duration = 300,
  callback = (_: HTMLElement) => {},
) => {
  el.style.transitionProperty = "height, margin, padding";
  el.style.transitionDuration = `${duration}ms`;
  el.style.height = `${el.offsetHeight}px`;
  el.offsetHeight;
  el.style.overflow = "hidden";
  el.style.height = "0";
  el.style.paddingTop = "0";
  el.style.paddingBottom = "0";
  el.style.marginTop = "0";
  el.style.marginBottom = "0";
  window.setTimeout(() => {
    el.style.display = "none";
    el.style.removeProperty("height");
    el.style.removeProperty("padding-top");
    el.style.removeProperty("padding-bottom");
    el.style.removeProperty("margin-top");
    el.style.removeProperty("margin-bottom");
    el.style.removeProperty("overflow");
    el.style.removeProperty("transition-duration");
    el.style.removeProperty("transition-property");
    callback(el);
  }, duration);
};

const slideDown = (
  el: HTMLElement,
  duration = 300,
  callback = (_: HTMLElement) => {},
) => {
  el.style.removeProperty("display");
  let { display } = window.getComputedStyle(el);
  if (display === "none") {
    display = "block";
  }
  el.style.display = display;
  const height = el.offsetHeight;
  el.style.overflow = "hidden";
  el.style.height = "0";
  el.style.paddingTop = "0";
  el.style.paddingBottom = "0";
  el.style.marginTop = "0";
  el.style.marginBottom = "0";
  el.offsetHeight;
  el.style.transitionProperty = "height, margin, padding";
  el.style.transitionDuration = `${duration}ms`;
  el.style.height = `${height}px`;
  el.style.removeProperty("padding-top");
  el.style.removeProperty("padding-bottom");
  el.style.removeProperty("margin-top");
  el.style.removeProperty("margin-bottom");
  window.setTimeout(() => {
    el.style.removeProperty("height");
    el.style.removeProperty("overflow");
    el.style.removeProperty("transition-duration");
    el.style.removeProperty("transition-property");
    callback(el);
  }, duration);
};

const transformDateInput = (value?: string | null): string =>
  value ? formatMediumDate(new Date(value)) : "";

const transformDateOutput = (value: string): Date | null =>
  value.length ? new Date(value) : null;

export {
  cutText,
  calculateDurationInMinutes,
  formatDate,
  formatLongDate,
  formatMediumDate,
  formatDateTime,
  capitalizeFirstLetter,
  capitalizeAllFirstLetters,
  onlyNumber,
  formatCurrency,
  timeAgo,
  diffTimeByNow,
  isset,
  toRaw,
  randomNumbers,
  toRGB,
  stringToHTML,
  slideUp,
  slideDown,
  transformDateInput,
  transformDateOutput,
};
