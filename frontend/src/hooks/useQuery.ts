import { useQuery as useBaseQuery } from "@tanstack/react-query";

// TODO: properly wrap react-query
// https://dev.to/michaelmangial1/wrapping-react-querys-usequery-a-use-case-for-wrapping-external-libraries-34ed
// https://majidlotfinia.medium.com/react-query-best-practices-separating-concerns-with-custom-hooks-3f1bc9051fa2
export const useQuery = useBaseQuery;
