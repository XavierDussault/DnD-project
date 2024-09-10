import axiosInstance from "@/utils/AxiosSetup";
import { build } from "@/utils/url-builder";
import { MailRequest } from "~dtos/requests/mail/mail-request";

const API_ENDPOINT = "/mail";

export const sendEmail = async (req: MailRequest) => {
  const url = build(`${API_ENDPOINT}/${req.route}`);
  await axiosInstance.post(url, req);
};
