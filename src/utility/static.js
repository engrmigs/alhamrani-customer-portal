// static dropdown options
import dayjs from "dayjs";

export const countryList = [{ code: "PH", name: "Philippines" }];
export const activeList = ["ACTIVE", "INACTIVE"];
export const perPageList = [10, 25, 50];
export const hostTypeList = ["EC2", "S3"];

export const shareList = [
  { id: 0, name: "Facebook", isSelected: false },
  { id: 1, name: "Twitter", isSelected: false },
  { id: 2, name: "LinkedIn", isSelected: false },
  { id: 3, name: "Email", isSelected: false },
];

export const socialMediaList = [
  "Facebook",
  "Instagram",
  "Twitter",
  "Youtube",
  "Linkedin",
];

export const inventoryTypeList = ["Master Inventory", "Branch Inventory"];

export const registrationTypeList = [
  "Input Password on Verification",
  "Input Password on Registration",
];

export const checkoutProcessTypeList = ["Retail", "Grocery"];

export const projectTypeList = [
  "Standard E-commerce",
  "Order Management System",
  "Insurance",
];

export const customerEmailSignupList = [
  {
    id: 0,
    name: "Customer Email Sign-up Notification for the Admin",
    isSelected: true,
  },
  {
    id: 1,
    name: "Customer Email Confirmation Notification",
    isSelected: true,
  },
  {
    id: 2,
    name: "Creation of User Account for the Customer Notification",
    isSelected: true,
  },
];

export const liveChatApplicationList = ["Zendesk", "Tawk.to", "Messenger"];

export const newsLetterApplicationList = ["MailChimp"];

export const onlinePaymentGatewayList = [
  "Paynamics",
  "GCash",
  "Maya (Credit Cards)",
  "Maya (Debit Cards & E-wallets)",
];
export const projectDeliveryAppList = ["N/A", "GrabExpress"];

export const grabExpressServiceList = [
  { id: "instant", name: "Instant", isSelected: false },
  { id: "sameday", name: "Same Day", isSelected: false },
  { id: "scheduled", name: "Scheduled", isSelected: false },
];
export const orderDeliveryNotificationList = [
  "All Order Status",
  "Placed Order and Order Completed Notification",
];

export const defaultOptionList = [
  { id: true, name: "Yes" },
  { id: false, name: "No" },
];
export const userRoleTypeList = [
  { id: 0, name: "Non-Project" },
  { id: 1, name: "Project" },
];
export const projectStatusList = [
  { id: 0, name: "INACTIVE" },
  { id: 1, name: "ACTIVE" },
];

export const shopperPermissionList = [
  {
    id: "supervisor",
    name: "Shoper Supervisor",
  },
  {
    id: "shopper",
    name: "Shopper Only",
  },
];

export const contentTypeList = ["Posts", "News", "Articles"];

export const dayList = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const meridiemList = ["AM", "PM"];

export const mediaTypeList = [
  { id: "document", name: "Document" },
  { id: "audio", name: "Audio" },
  { id: "image", name: "Image" },
];
// filter list
export const clientFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Enrollment Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Enrollment Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Role Name: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Role Name: A - Z" },
];

export const userFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Creation Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Creation Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Role Name: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Role Name: A - Z" },
];

export const postTypeFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Creation Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Creation Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Post Type: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Post Type: A - Z" },
  { id: 5, sortBy: "desc", field: "content_type", name: "Content Type: Z - A" },
  { id: 6, sortBy: "asc", field: "content_type", name: "Content Type: A - Z" },
];

export const projectFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Creation Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Creation Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Project Name: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Project Name: A - Z" },
];

export const branchFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Creation Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Creation Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Branch Name: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Branch Name: A - Z" },
];

export const mediaFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Upload Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Upload Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Media File Name: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Media File Name: A - Z" },
];

export const productTypeFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Creation Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Creation Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Product Type Name: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Product Type Name: A - Z" },
];

export const productCategoryFilterList = [
  {
    id: 1,
    sortBy: "asc",
    field: "position",
    name: "Position: Lowest to Highest",
  },
  {
    id: 2,
    sortBy: "desc",
    field: "position",
    name: "Position: Highest to Lowest",
  },
  {
    id: 3,
    sortBy: "desc",
    field: "created_at",
    name: "Creation Date: Latest to Oldest",
  },
  {
    id: 4,
    sortBy: "asc",
    field: "created_at",
    name: "Creation Date: Oldest to Latest",
  },
  {
    id: 5,
    sortBy: "desc",
    field: "name",
    name: "Product Category Name: Z - A",
  },
  { id: 6, sortBy: "asc", field: "name", name: "Product Category Name: A - Z" },
];

export const productFilterList = [
  {
    id: 1,
    sortBy: "desc",
    field: "created_at",
    name: "Creation Date: Latest to Oldest",
  },
  {
    id: 2,
    sortBy: "asc",
    field: "created_at",
    name: "Creation Date: Oldest to Latest",
  },
  { id: 3, sortBy: "desc", field: "name", name: "Product Name: Z - A" },
  { id: 4, sortBy: "asc", field: "name", name: "Product Name: A - Z" },
  {
    id: 5,
    sortBy: "desc",
    field: "manufactured_date",
    name: "Manufactured Date: Latest to Oldest",
  },
  {
    id: 6,
    sortBy: "asc",
    field: "manufactured_date",
    name: "Manufactured Date: Oldest to Latest",
  },
  {
    id: 7,
    sortBy: "desc",
    field: "expiry_date",
    name: "Expiry Date: Latest to Oldest",
  },
  {
    id: 8,
    sortBy: "asc",
    field: "expiry_date",
    name: "Expiry Date: Oldest to Latest",
  },
];

export const specialDiscountList = [
  "0% (Ineligible)",
  "20% (Gross VAT Discount)",
  "5% (Net VAT Discount)",
];

export const outOfStockBehaviorList = [
  "Disable Cart Button",
  "Remove from Catalog",
  "Allow checkout",
];

// formatting and validation functions

export const stringLimit = (string, length = 20) => {
  if (string.length >= length) {
    return string.slice(0, length) + "...";
  }
  return string;
};

export const isNumeric = (e, isWholeNumber = false) => {
  if (isWholeNumber) {
    if (e.keyCode == 190 || e.keyCode == 110 || e.keyCode == 46) {
      e.preventDefault();
    }
  }
  if (e.keyCode != 46 && e.keyCode > 31 && (e.keyCode < 48 || e.keyCode > 57)) {
    e.preventDefault();
  } else {
    return true;
  }
};

export const toStandard = (militartyTime, objectReturn = false) => {
  const timeArr = militartyTime.split(":");
  const hours = parseInt(timeArr[0]);
  const minutes = parseInt(timeArr[1]);

  let standardTime = "";

  if (hours > 0 && hours <= 12) {
    standardTime = "" + hours;
  } else if (hours > 12) {
    standardTime = "" + (hours - 12);
  } else if (hours == 0) {
    standardTime = "12";
  }

  standardTime += `${minutes < 10 ? ":0" + minutes : ":" + minutes}`;
  const amp = hours >= 12 ? "PM" : "AM";
  return objectReturn
    ? {
      time: standardTime.length === 4 ? `0${standardTime}` : standardTime,
      type: amp,
    }
    : `${standardTime} ${amp}`;
};
export const toMilitary = (standard, type = "AM") => {
  let [hours, minutes] = standard.split(":");
  hours = hours === "12" ? "00" : hours;
  hours = type === "PM" ? parseInt(hours, 10) + 12 : hours;
  return `${hours}:${minutes}`;
};

export const formatField = (arr) => {
  const formatter = (item) => {
    let formatItem = item.replace(/_/g, " ").split(" ");
    for (let i = 0; i < formatItem.length; i++) {
      formatItem[i] = formatItem[i][0].toUpperCase() + formatItem[i].substr(1);
    }
    return formatItem;
  };

  if (typeof arr == "object") {
    if (arr.length) {
      let field_val = [];
      arr.forEach((item) => {
        let val = formatter(item);
        val = val.join(" ");
        field_val.push(val);
      });

      return field_val.join(", ");
    }
  } else {
    let val = formatter(arr);
    val = val.join(" ");
    return val;
  }
};

export const formatDate = (time, format) => {
  if (format && time) {
    return dayjs(String(time)).format(format);
  }
  const dateTime = new Date(time).toLocaleString();
  return dateTime.split(",")[0];
};

export const formatCurrency = (amount) => {
  var formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "PHP",
  });
  let total = formatter.format(amount).replace(/\.00$/, '')
  return total.substring(1) + ` ر.س.`;s
};

export const formatUSDCurrency = (amount) => {
  var formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  let total = formatter.format(amount).replace(/\.00$/, '')
  return `$ ` + total.substring(1);
};

//rule validations

export const defaultFieldRules = [
  (v) => {
    if (v) return true;

    return "This field is required.";
  },
];

export const emailRules = [
  (v) => !!v || "This field is required.",
  (v) =>
    !v ||
    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v) ||
    "Incorrect email."
];

const coordinateRules = [
  (v) => !!v || "This field is required.",
  (v) => !isNaN(parseFloat(v)) || "Invalid coordinates",
];

export const longitudeRules = [
  ...coordinateRules,
  (v) => parseFloat(v || "0") <= 180 || "Maximum longitude is 180.",
  (v) => parseFloat(v || "0") >= -180 || "Minimum longitude is -180.",
];

export const latitudeRules = [
  ...coordinateRules,
  (v) => parseFloat(v || "0") <= 90 || "Maximum latitude is 90.",
  (v) => parseFloat(v || "0") >= -90 || "Minimum latitude is -90.",
];

export const firstNameRules = [
  (v) => !!v || "This field is required.",
  (v) =>
    /^[a-zA-Z \,\.\-\']+$/.test(v) ||
    "The input value contains an invalid character(s).",
];

export const lastNameRules = [
  (v) => !!v || "This field is required.",
  (v) =>
    /^[a-zA-Z \,\.\-\']+$/.test(v) ||
    "The input value contains an invalid character(s).",
];

export const zipNameRules = [
  (v) => !!v || "This field is required.",
  (v) =>
    /^[a-zA-Z ]+$/.test(v) ||
    "The input value contains an invalid character(s).",
];

export const alphaNumeric = [
  (v) => !!v || "This field is required.",
  (v) =>
    /^[a-zA-Z0-9]+$/.test(v) ||
    "The input value contains an invalid character(s).",
];

export const numeric = [
  (v) =>
    /^[0-9]+$/.test(v) || "The input value contains an invalid character(s).",
];

export const idUploadRule = [
  (v) => !!v || "This field is required",
  (v) => (v && v.length > 0) || "This field is required",
];

export const minRules = (min, v, text = 'digits') => {
  return (v || "").length >= min || `Must be at least ${min} ${text} long.`;
};

export const maxRules = (max, v) => {
  return (
    (v || "").length < max ||
    `Maximum of ${max} characters allowed have been reached.`
  );
};

export const businessNature = [
  "Agricultural Services",
  "Contracted Services",
  "Transportation Services",
  "Utility Services",
  "Retail Outlet Services",
  "Clothing Stores",
  "Miscellaneous Stores",
  "Business Services",
]

export function readableFileSize(attachmentSize) {
  const DEFAULT_SIZE = 0;
  const fileSize = attachmentSize ?? DEFAULT_SIZE;

  if (!fileSize) {
    return `${DEFAULT_SIZE} kb`;
  }

  const sizeInKb = fileSize / 1024;

  if (sizeInKb > 1024) {
    return `${(sizeInKb / 1024).toFixed(2)} mb`;
  } else {
    return `${sizeInKb.toFixed(2)} kb`;
  }
}

export function formatMoney(amount, decimalCount = 2, decimal = ".", thousands = ",") {
  try {
    decimalCount = Math.abs(decimalCount);
    decimalCount = isNaN(decimalCount) ? 2 : decimalCount;

    const negativeSign = amount < 0 ? "-" : "";

    let i = parseInt(
      (amount = Math.abs(Number(amount) || 0).toFixed(decimalCount))
    ).toString();
    let j = i.length > 3 ? i.length % 3 : 0;

    return (
      negativeSign +
      (j ? i.substr(0, j) + thousands : "") +
      i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + thousands) +
      (decimalCount
        ? decimal +
        Math.abs(amount - i)
          .toFixed(decimalCount)
          .slice(2)
        : "")
    );
  } catch (e) {
    console.log(e);
  }
}
export const formatBytes = (bytes, decimals = 2) => {
  if (!+bytes) return '0 Bytes'
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(Math.round(dm)))} ${sizes[i]}`
}
export const getContractStatusLabel = (key) => {
  switch (key) {
    case 'DRAFT':
        return 'Draft Contract'
    case 'PENDING_REVIEW':
        return 'Contract Pending Review'
    case 'APPROVED':
        return 'Contract Approved'
    case 'FOR_SIGNATURE':
        return 'Contract For Signature:'
    case 'SIGNED':
        return 'Contract Signed'
    case 'REJECTED':
        return 'Contract Rejected'
    case 'CANCELLED':
        return 'Cancelled Contract'
    case 'ACTIVE':
        return 'Active Contract'
    case 'PENDING_REAPPROVAL':
        return 'Pending Reapproval'
    case 'INACTIVE':
        return 'Inactive Contract'
    case 'PRETERMINATED':
        return 'Preterminated Contract'
    case 'PENDING_CANCELLATION':
        return 'Pending Cancellation Contract'
    default:
      return ''
  }
}