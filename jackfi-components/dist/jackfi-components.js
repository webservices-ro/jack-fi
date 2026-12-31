import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { useCallback as r, useEffect as i, useId as a, useLayoutEffect as o, useRef as s, useState as c } from "react";
// src/AnpcLogo.jsx
function l() {
	return /* @__PURE__ */ t("div", {
		className: "jackfi-footer-anpc",
		children: /* @__PURE__ */ t("a", {
			href: "https://reclamatiisal.anpc.ro/",
			target: "_blank",
			rel: "noreferrer",
			children: /* @__PURE__ */ t("img", {
				src: "/wp-content/uploads/2026/12/sal_litigii.png",
				alt: "Soluționarea alternativă a litigiilor - ANPC",
				loading: "lazy"
			})
		})
	});
}
// src/Footer.jsx
function u({ html: e }) {
	return e ? /* @__PURE__ */ t("div", {
		dangerouslySetInnerHTML: { __html: e },
		style: { display: "contents" }
	}) : null;
}
function d({ menuHtml: e, hoursHtml: r, footerSidebarHtml: i }) {
	return /* @__PURE__ */ n("div", {
		className: "jackfi-footer-fallback has-newsletter",
		children: [
			/* @__PURE__ */ n("section", { children: [
				/* @__PURE__ */ t("h3", { children: "Linkuri Utile" }),
				e ? /* @__PURE__ */ t("div", {
					className: "jackfi-footer-menu",
					children: /* @__PURE__ */ t(u, { html: e })
				}) : null,
				/* @__PURE__ */ t(l, {})
			] }),
			/* @__PURE__ */ n("section", { children: [
				/* @__PURE__ */ t("h3", { children: "Cum ne găsești" }),
				/* @__PURE__ */ t("strong", { children: "Office:" }),
				/* @__PURE__ */ n("p", { children: [
					/* @__PURE__ */ t("a", {
						href: "tel:0724065445",
						children: "0724.065.445"
					}),
					/* @__PURE__ */ t("br", {}),
					/* @__PURE__ */ t("a", {
						href: "tel:0723425255",
						children: "0723.425.255"
					})
				] }),
				/* @__PURE__ */ t("a", {
					href: "mailto:support@jack-fi.ro",
					children: "support@jack-fi.ro"
				}),
				/* @__PURE__ */ t("strong", { children: "Departament Vânzări:" }),
				/* @__PURE__ */ t("p", { children: /* @__PURE__ */ t("a", {
					href: "tel:0724065445",
					children: "0724.065.445"
				}) }),
				/* @__PURE__ */ t("a", {
					href: "mailto:sales@audioconcept.ro",
					children: "sales@audioconcept.ro"
				}),
				/* @__PURE__ */ t("strong", { children: "Departament Tehnic:" }),
				/* @__PURE__ */ t("p", { children: /* @__PURE__ */ t("a", {
					href: "tel:0724065445",
					children: "0724.065.445"
				}) }),
				/* @__PURE__ */ t("a", {
					href: "mailto:sales@audioconcept.ro",
					children: "sales@audioconcept.ro"
				})
			] }),
			/* @__PURE__ */ n("section", {
				className: "jackfi-footer-location",
				children: [
					/* @__PURE__ */ t("h3", { children: "Unde ne găsești" }),
					r ? /* @__PURE__ */ t(u, { html: r }) : /* @__PURE__ */ n("p", {
						className: "jackfi-footer-address",
						children: [
							"Str. IZVOR 82-84",
							/* @__PURE__ */ t("br", {}),
							"ORAR Luni-Vineri 12-20",
							/* @__PURE__ */ t("br", {}),
							"Sâmbăta cu programare",
							/* @__PURE__ */ t("br", {}),
							"PREALABILA 11-16",
							/* @__PURE__ */ t("br", {}),
							"Pentru detalii și programări inclusiv sâmbăta vă rugăm sunați la ",
							/* @__PURE__ */ t("a", {
								href: "tel:0724065445",
								children: "0724.065.445"
							})
						]
					}),
					/* @__PURE__ */ t("iframe", {
						className: "jackfi-footer-google-map",
						src: "https://www.google.com/maps?q=Strada+Izvor+82-84,+Bucuresti&output=embed",
						title: "Hartă Google Maps - Str. Izvor 82-84",
						loading: "lazy",
						referrerPolicy: "no-referrer-when-downgrade"
					})
				]
			}),
			i ? /* @__PURE__ */ n("section", {
				className: "footer-sidebar",
				children: [/* @__PURE__ */ t("h3", { children: "Hai în comunitatea noastră de newsletter!" }), /* @__PURE__ */ t(u, { html: i })]
			}) : null
		]
	});
}
function f({ data: e = {} }) {
	let { copyrightHtml: r = "", footerClass: i = "", footerMainHtml: a = "", footerMenuHtml: o = "", footerHoursHtml: s = "", footerSidebarHtml: c = "", showNewsletter: l = !1, showFooter: f = !0, socialLinks: p = [] } = e, m = p.length ? p : [{
		label: "YouTube",
		url: "https://www.youtube.com/@jackfi"
	}, {
		label: "Facebook",
		url: "https://www.facebook.com/jackfi.ro"
	}];
	return /* @__PURE__ */ n("div", {
		className: "jackfi-footer-root",
		children: [
			/* @__PURE__ */ n("div", {
				className: "jackfi-footer-follow",
				"aria-label": "Urmărește-ne pe rețelele sociale",
				children: [/* @__PURE__ */ t("span", { children: "Urmărește-ne pe rețelele sociale" }), /* @__PURE__ */ t("div", {
					className: "jackfi-footer-follow-links",
					children: m.map((e, r) => /* @__PURE__ */ n("a", {
						className: r === 0 ? "is-youtube" : "is-facebook",
						href: e.url,
						target: "_blank",
						rel: "noreferrer",
						"aria-label": e.label,
						children: [/* @__PURE__ */ t("svg", {
							viewBox: "0 0 24 24",
							"aria-hidden": "true",
							children: /* @__PURE__ */ t("path", { d: r === 0 ? "M21.6 7.2a2.9 2.9 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 1.9 12a30 30 0 0 0 .5 4.8 2.9 2.9 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.9 2.9 0 0 0 2-2 30 30 0 0 0 .5-4.8 30 30 0 0 0-.5-4.8ZM10 15.6V8.4l6 3.6-6 3.6Z" : "M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" })
						}), e.label]
					}, `${e.url}-${r}`))
				})]
			}),
			f ? /* @__PURE__ */ t("div", {
				className: `group ${i}`,
				id: "footer",
				children: /* @__PURE__ */ n("div", {
					className: "inner",
					children: [/* @__PURE__ */ t(d, {
						menuHtml: o,
						hoursHtml: s,
						footerSidebarHtml: c
					}), /* @__PURE__ */ t("div", { className: "clear" })]
				})
			}) : null,
			/* @__PURE__ */ t("div", {
				id: "copyright",
				children: /* @__PURE__ */ t("div", {
					className: "jackfi-footer-copyright",
					children: /* @__PURE__ */ t(u, { html: r })
				})
			})
		]
	});
}
// src/MobileDrawer.jsx
function p({ children: r, id: a, open: o, onClose: s, title: c = "MENU" }) {
	return i(() => {
		if (!o) return;
		let e = document.body.style.overflow, t = (e) => {
			e.key === "Escape" && s();
		};
		return document.body.style.overflow = "hidden", document.addEventListener("keydown", t), () => {
			document.body.style.overflow = e, document.removeEventListener("keydown", t);
		};
	}, [o, s]), /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("button", {
		"aria-label": `Close ${c.toLowerCase()}`,
		className: "jackfi-drawer__backdrop",
		onClick: s,
		tabIndex: o ? 0 : -1,
		type: "button"
	}), /* @__PURE__ */ n("div", {
		"aria-label": c,
		"aria-modal": o ? "true" : void 0,
		className: "jackfi-drawer__panel sommerce-menu__panel",
		id: a,
		role: o ? "dialog" : void 0,
		children: [/* @__PURE__ */ n("div", {
			className: "jackfi-drawer__header",
			children: [/* @__PURE__ */ t("strong", { children: c }), /* @__PURE__ */ t("button", {
				"aria-label": `Close ${c.toLowerCase()}`,
				className: "jackfi-drawer__close",
				onClick: s,
				type: "button",
				children: "×"
			})]
		}), r]
	})] });
}
// src/MobileNavbar.jsx
function m(e = "") {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("producator");
}
function h(e = "") {
	return e.replace(/^\s*-\s*/, "");
}
function g(e = "") {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("oferte speciale");
}
function _({ items: e, closeMenu: r }) {
	let i = s(null), a = e?.length === 1 && e[0].children?.length ? e[0] : null, c = a?.label || "Branduri", l = (a?.children || e || []).filter((e) => e.image);
	return o(() => {
		let e = i.current, t = e?.closest(".is-producers-menu");
		if (!e || !t) return;
		let n = () => {
			let n = t.getBoundingClientRect().left;
			e.style.setProperty("--sommerce-producer-center", `${window.innerWidth / 2 - n}px`);
		};
		return n(), window.addEventListener("resize", n), () => window.removeEventListener("resize", n);
	}, []), l.length ? /* @__PURE__ */ n("ul", {
		className: "sommerce-menu__list sommerce-menu__producer-grid",
		"data-depth": "1",
		ref: i,
		children: [/* @__PURE__ */ t("li", {
			className: "sommerce-menu__producer-heading",
			children: c
		}), l.map((e) => /* @__PURE__ */ t("li", {
			className: "sommerce-menu__item",
			children: /* @__PURE__ */ t("a", {
				"aria-label": e.label,
				className: "sommerce-menu__link",
				href: e.url,
				onClick: r,
				title: e.label,
				children: /* @__PURE__ */ t("img", {
					alt: h(e.label),
					className: "sommerce-menu__brand-logo",
					loading: "lazy",
					src: e.image
				})
			})
		}, e.id ?? `${e.label}-${e.url}`))]
	}) : null;
}
function v({ items: e, closeMenu: r, depth: i = 0, parentUrl: a = "" }) {
	return e?.length ? /* @__PURE__ */ n("ul", {
		className: "sommerce-menu__list",
		"data-depth": i,
		children: [i > 0 && a ? /* @__PURE__ */ t("li", {
			className: "sommerce-menu__view-all",
			children: /* @__PURE__ */ n("a", {
				href: a,
				onClick: r,
				children: ["Vezi toate ", /* @__PURE__ */ t("span", {
					"aria-hidden": "true",
					children: "→"
				})]
			})
		}) : null, e.map((e) => /* @__PURE__ */ t(S, {
			closeMenu: r,
			depth: i,
			item: e
		}, e.id ?? `${i}-${e.label}-${e.url}`))]
	}) : null;
}
function y({ closeMenu: e, depth: r, hasChildren: i = !1, item: a, onParentClick: o }) {
	let s = !r && g(a.label);
	return /* @__PURE__ */ n("a", {
		"aria-current": a.current ? "page" : void 0,
		className: "sommerce-menu__link",
		href: a.url,
		onClick: i ? o : e,
		children: [
			s ? /* @__PURE__ */ n("svg", {
				"aria-hidden": "true",
				className: "sommerce-menu__sale-icon",
				viewBox: "0 0 24 24",
				children: [/* @__PURE__ */ t("path", { d: "M2 14 14 2h8v8L10 22z" }), /* @__PURE__ */ t("circle", {
					cx: "17.5",
					cy: "6.5",
					r: "1.3"
				})]
			}) : null,
			/* @__PURE__ */ t("span", { children: h(a.label) }),
			i ? /* @__PURE__ */ t("span", {
				"aria-hidden": "true",
				className: `sommerce-menu__arrow sommerce-menu__link-arrow${r > 0 ? " is-sideways" : ""}`
			}) : null
		]
	});
}
function b({ closeMenu: e, depth: r, item: i }) {
	let [a, o] = c(!1), s = r === 0 && m(i.label);
	return /* @__PURE__ */ n("li", {
		className: `sommerce-menu__item has-children${i.current ? " is-current" : ""}${a ? " is-submenu-open" : ""}${s ? " is-producers-menu" : ""}`,
		children: [
			/* @__PURE__ */ t(y, {
				closeMenu: e,
				depth: r,
				hasChildren: !0,
				item: i,
				onParentClick: (t) => {
					window.innerWidth <= 980 ? (t.preventDefault(), t.stopPropagation(), o((e) => !e)) : e();
				}
			}),
			/* @__PURE__ */ t("button", {
				"aria-expanded": a,
				"aria-label": `${a ? "Collapse" : "Expand"} ${i.label}`,
				className: "sommerce-menu__submenu-toggle",
				onClick: () => o((e) => !e),
				type: "button",
				children: /* @__PURE__ */ t("span", {
					"aria-hidden": "true",
					className: "sommerce-menu__arrow"
				})
			}),
			s ? /* @__PURE__ */ t(_, {
				items: i.children,
				closeMenu: e
			}) : /* @__PURE__ */ t(v, {
				items: i.children,
				closeMenu: e,
				depth: r + 1,
				parentUrl: i.url
			})
		]
	});
}
function x({ closeMenu: e, depth: n, item: r }) {
	return /* @__PURE__ */ t("li", {
		className: `sommerce-menu__item${r.current ? " is-current" : ""}`,
		children: /* @__PURE__ */ t(y, {
			closeMenu: e,
			depth: n,
			item: r
		})
	});
}
function S(e) {
	return e.item.children?.length ? /* @__PURE__ */ t(b, { ...e }) : /* @__PURE__ */ t(x, { ...e });
}
function C({ items: e, label: i = "Menu" }) {
	let [o, s] = c(!1), l = a(), u = r(() => s(!1), []);
	return /* @__PURE__ */ n("nav", {
		"aria-label": i,
		className: `sommerce-menu${o ? " is-open" : ""}`,
		children: [/* @__PURE__ */ n("button", {
			"aria-controls": l,
			"aria-expanded": o,
			className: "sommerce-menu__toggle",
			onClick: () => s((e) => !e),
			type: "button",
			children: [/* @__PURE__ */ n("span", {
				"aria-hidden": "true",
				className: "sommerce-menu__toggle-icon",
				children: [
					/* @__PURE__ */ t("i", {}),
					/* @__PURE__ */ t("i", {}),
					/* @__PURE__ */ t("i", {})
				]
			}), /* @__PURE__ */ t("span", { children: i })]
		}), /* @__PURE__ */ t(p, {
			id: l,
			onClose: u,
			open: o,
			title: "MENU",
			children: /* @__PURE__ */ t(v, {
				items: e,
				closeMenu: u
			})
		})]
	});
}
// src/HeaderMarkup.jsx
function w(e) {
	if (e.icon && e.icon !== "lock") return e.icon;
	if (e.icon === "lock") return /login/i.test(e.label) ? "login" : "logout";
	let t = e.label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	return t.includes("logout") || t.includes("deconect") ? "logout" : t.includes("login") || t.includes("autentif") ? "login" : t.includes("showroom") ? "showroom" : t.includes("contact") ? "contact" : t.includes("cum cumpar") ? "how-to-buy" : "";
}
function T({ name: r }) {
	return r ? /* @__PURE__ */ t("svg", {
		"aria-hidden": "true",
		className: "sommerce-header__utility-icon",
		fill: "none",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ t("g", {
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			strokeWidth: "1.7",
			children: {
				login: /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("path", { d: "M10 5V3h8v18h-8v-2" }), /* @__PURE__ */ t("path", { d: "m3 12 4-4m-4 4 4 4m-4-4h11" })] }),
				logout: /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("path", { d: "M14 5V3H6v18h8v-2" }), /* @__PURE__ */ t("path", { d: "m21 12-4-4m4 4-4 4m4-4H10" })] }),
				showroom: /* @__PURE__ */ n(e, { children: [
					/* @__PURE__ */ t("path", { d: "M4 10h16l-2-6H6l-2 6Z" }),
					/* @__PURE__ */ t("path", { d: "M5 10v10h14V10M9 20v-6h6v6" }),
					/* @__PURE__ */ t("path", { d: "M4 10c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0" })
				] }),
				contact: /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("path", { d: "M3 5h18v14H3z" }), /* @__PURE__ */ t("path", { d: "m3 6 9 7 9-7" })] }),
				"how-to-buy": /* @__PURE__ */ n(e, { children: [
					/* @__PURE__ */ t("path", { d: "M4 5h2l2 10h9l2-7H7" }),
					/* @__PURE__ */ t("circle", {
						cx: "10",
						cy: "19",
						r: "1"
					}),
					/* @__PURE__ */ t("circle", {
						cx: "17",
						cy: "19",
						r: "1"
					}),
					/* @__PURE__ */ t("path", { d: "M14 3a3 3 0 0 1 0 5c-1 .5-1 1-1 2m0 2h.01" })
				] })
			}[r]
		})
	}) : null;
}
function E({ data: e = {}, modifier: r = "" }) {
	let { siteName: i = "Jack-fi", homeUrl: a = "/", logoUrl: o = "", description: s = "", utilityItems: c = [], searchAction: l = "/", cart: u = null, menuItems: d = [], mobileMenuItems: f = d } = e, p = r.includes("mobile") ? f : d;
	return /* @__PURE__ */ t("div", {
		className: `sommerce-header ${r}`.trim(),
		children: /* @__PURE__ */ t("div", {
			className: "sommerce-header__container",
			children: /* @__PURE__ */ n("div", {
				className: "sommerce-header__inner",
				children: [
					/* @__PURE__ */ t("nav", {
						"aria-label": "Utility navigation",
						className: "sommerce-header__utility",
						children: c.map((e) => {
							let r = w(e);
							return /* @__PURE__ */ n("a", {
								className: r ? `has-icon is-${r}` : "",
								href: e.url,
								children: [/* @__PURE__ */ t(T, { name: r }), e.label]
							}, `${e.label}-${e.url}`);
						})
					}),
					/* @__PURE__ */ n("div", {
						className: "sommerce-header__middle",
						children: [
							/* @__PURE__ */ n("a", {
								className: "sommerce-header__logo",
								href: a,
								title: i,
								children: [o ? /* @__PURE__ */ t("img", {
									alt: `${i} logo`,
									src: o
								}) : /* @__PURE__ */ t("span", { children: i }), s && /* @__PURE__ */ t("small", { children: s })]
							}),
							/* @__PURE__ */ n("form", {
								action: l,
								className: "sommerce-header__search",
								method: "get",
								role: "search",
								children: [
									/* @__PURE__ */ t("label", {
										className: "screen-reader-text",
										htmlFor: "sommerce-header-search",
										children: "Search"
									}),
									/* @__PURE__ */ t("input", {
										id: "sommerce-header-search",
										name: "s",
										placeholder: "Caută produse sau branduri...",
										type: "search"
									}),
									/* @__PURE__ */ t("input", {
										name: "post_type",
										type: "hidden",
										value: "product"
									}),
									/* @__PURE__ */ t("button", {
										"aria-label": "Caută",
										type: "submit",
										children: /* @__PURE__ */ n("svg", {
											"aria-hidden": "true",
											className: "sommerce-header__search-icon",
											viewBox: "0 0 24 24",
											children: [/* @__PURE__ */ t("circle", {
												cx: "10",
												cy: "10",
												r: "7.5"
											}), /* @__PURE__ */ t("path", { d: "m16 16 6 6" })]
										})
									})
								]
							}),
							u && /* @__PURE__ */ n("a", {
								className: "sommerce-header__cart",
								href: u.url,
								children: [
									/* @__PURE__ */ n("span", {
										className: "sommerce-header__cart-icon-wrap",
										children: [/* @__PURE__ */ n("svg", {
											"aria-hidden": "true",
											className: "sommerce-header__cart-icon",
											viewBox: "0 0 24 24",
											children: [
												/* @__PURE__ */ t("path", { d: "M1 3h3l3 13h13l2-10H5" }),
												/* @__PURE__ */ t("circle", {
													cx: "9",
													cy: "20",
													r: "1.5"
												}),
												/* @__PURE__ */ t("circle", {
													cx: "18",
													cy: "20",
													r: "1.5"
												})
											]
										}), u.count ? /* @__PURE__ */ t("b", {
											className: "sommerce-header__cart-count",
											children: u.count
										}) : null]
									}),
									/* @__PURE__ */ n("span", {
										className: "sommerce-header__cart-copy",
										children: [/* @__PURE__ */ t("small", { children: "Coșul meu" }), /* @__PURE__ */ t("strong", { children: u.total })]
									}),
									/* @__PURE__ */ t("span", {
										className: "sommerce-header__cart-mobile-summary",
										children: u.total
									})
								]
							})
						]
					}),
					/* @__PURE__ */ t("div", {
						className: "sommerce-header__menu",
						children: /* @__PURE__ */ t(C, {
							items: p,
							label: "MENU"
						})
					})
				]
			})
		})
	});
}
// src/HeaderDesktop.jsx
function D({ data: e }) {
	return /* @__PURE__ */ t(E, {
		data: e,
		modifier: "sommerce-header--modern"
	});
}
// src/HeaderMobile.jsx
function O({ data: e }) {
	return /* @__PURE__ */ t(E, {
		data: e,
		modifier: "sommerce-header--mobile"
	});
}
// src/Header.jsx
function k({ data: e = {} }) {
	let [n, r] = c(() => typeof window < "u" && window.matchMedia("(min-width: 981px)").matches);
	return i(() => {
		let e = window.matchMedia("(min-width: 981px)"), t = (e) => r(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []), t(n ? D : O, { data: e });
}
// src/ProductCard.jsx
function A(e) {
	return e.replace(/pre(?:ț|t)ul\s+ini(?:ț|t)ial\s+a\s+fost\s*:?/gi, "").replace(/pre(?:ț|t)ul\s+curent\s+este\s*:?/gi, "").replace(/\s*interval\s+de\s+pre(?:ț|t)uri\s*:\s*[\d.,]+\s*lei\s*p(?:â|a)na\s+la\s*[\d.,]+\s*lei/gi, "").replace(/(\d{4,}(?:[.,]\d+)?)\s*(?:lei\s*)?[-–—]\s*\d{4,}(?:[.,]\d+)?(\s*lei)?/gi, "$1$2").replace(/\b\d{4,}(?:[.,]\d+)?\b/g, (e) => {
		let t = /^\d{1,3}(?:\.\d{3})+$/.test(e) ? e.replace(/\./g, "") : e.replace(",", "."), n = Number(t);
		return Number.isFinite(n) ? n.toLocaleString("ro-RO") : e;
	});
}
function j(e) {
	let t = document.createElement("textarea");
	return t.innerHTML = e, t.value;
}
function M(e) {
	return j(A(e.replace(/<[^>]+>/g, " ").replace(/.*?interval\s+de\s+pre(?:ț|t)uri.*?:\s*[\d.,]+\s*lei\s*p(?:â|a)na\s+la\s*[\d.,]+\s*lei.*/i, "")).replace(/\s+/g, " ").trim());
}
function N(r) {
	let i = A(r), a = i.match(/<del[^>]*>([\s\S]*?)<\/del>/i), o = i.match(/<ins[^>]*>([\s\S]*?)<\/ins>/i);
	if (a || o) return /* @__PURE__ */ n(e, { children: [a && /* @__PURE__ */ t("del", { children: M(a[1]) }), o && /* @__PURE__ */ t("ins", { children: M(o[1]) })] });
	let s = i.replace(/<[^>]+>/g, " ");
	if (/interval\s+de\s+pre(?:ț|t)uri|p(?:â|a)na\s+la/i.test(s)) {
		let e = s.match(/\d{1,3}(?:[.\s]\d{3})*(?:[.,]\d+)?/);
		if (e) return `${e[0]} lei`;
	}
	return M(i);
}
function P({ data: e = {} }) {
	let { image: r = "", imageAlt: i = "", images: a = [], gallery: o = [], title: s = "", price: c = "", priceHtml: l = "", rating: u = 0, ratingCount: d = 0, ratingHtml: f = "", url: p = "#", detailsUrl: m = p, optionsUrl: h = p, optionsLabel: g = "Opțiuni" } = e, _ = (Array.isArray(a) && a.length ? a : Array.isArray(o) && o.length ? o : r ? [r] : []).map((e) => typeof e == "string" ? { src: e } : e).filter((e) => e?.src || e?.url || e?.image), v = _[0], y = v?.src || v?.url || v?.image, b = v?.alt || i || s;
	return /* @__PURE__ */ n("article", {
		className: `jackfi-product-card${d > 0 || u > 0 || f ? " has-reviews" : ""}`,
		children: [
			_.length > 0 && /* @__PURE__ */ t("a", {
				className: "jackfi-product-card__image-link",
				href: p,
				children: /* @__PURE__ */ t("img", {
					className: "jackfi-product-card__image",
					src: y,
					alt: b
				})
			}),
			/* @__PURE__ */ t("h2", {
				className: "jackfi-product-card__title",
				children: /* @__PURE__ */ t("a", {
					href: p,
					children: s
				})
			}),
			(l || c) && /* @__PURE__ */ t("div", {
				className: "jackfi-product-card__price",
				children: l ? /* @__PURE__ */ t("span", { children: N(l) }) : c
			}),
			(f || d > 0 || u > 0) && /* @__PURE__ */ n("div", {
				className: "jackfi-product-card__rating",
				"aria-label": `${u || 5} out of 5 stars`,
				children: [f ? /* @__PURE__ */ t("span", { dangerouslySetInnerHTML: { __html: f } }) : "★★★★★", d > 0 && /* @__PURE__ */ n("span", {
					className: "jackfi-product-card__review-count",
					children: [
						"(",
						d,
						")"
					]
				})]
			}),
			/* @__PURE__ */ n("div", {
				className: "jackfi-product-card__actions",
				children: [/* @__PURE__ */ t("a", {
					className: "jackfi-product-card__details",
					href: m,
					children: "DETALII"
				}), /* @__PURE__ */ t("a", {
					className: "jackfi-product-card__options",
					href: h,
					children: g
				})]
			})
		]
	});
}
export { f as Footer, k as Header, C as Menu, C as MobileNavbar, p as MobileDrawer, P as ProductCard };
