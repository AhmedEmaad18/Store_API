export interface ItemUnit {
  UnitName: string;
  Price: number;
  DefaultCost?: number;
  Qty?: number;
  ManualCode?: string;
  Code?: string;
  ItemImages?: { Image: string }[];
}

export interface ItemDetail {
  Id: number;
  NameAr: string;
  NameEn?: string;
  Code?: string;
  ItemGroupId?: number;
  TotalInQty?: number;
  TotalOutQty?: number;
  Balance?: number;
  Vat?: number;
  HasBonus?: boolean;
  Description?: string;
  HowToUse?: string;
  Specifications?: string;
  ItemUnits?: ItemUnit[];
}


export interface ItemSummary {
  Id: number;
  NameAr: string;
  Price: number;
  ItemUnits?: ItemUnit[];
}
export interface CachedItem {
  data: ItemDetail;
  expiry: number;
}
export interface CachedPage {
  data: { items: ItemSummary[]; totalCount: number };
  expiry: number;
}
