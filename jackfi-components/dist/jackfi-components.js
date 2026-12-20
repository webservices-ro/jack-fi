import { useCallback as e, useEffect as t, useId as n, useLayoutEffect as r, useRef as i, useState as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// jackfi-components/src/Footer.jsx
function l({ html: e }) {
	return e ? /* @__PURE__ */ s("div", {
		dangerouslySetInnerHTML: { __html: e },
		style: { display: "contents" }
	}) : null;
}
var u = (e) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 70"><rect width="90" height="70" fill="#222"/><rect x="22" y="12" width="46" height="46" rx="4" fill="${e}"/><circle cx="45" cy="35" r="13" fill="#111"/><circle cx="45" cy="35" r="7" fill="#444"/><rect x="28" y="57" width="34" height="3" fill="#aaa"/></svg>`)}`, d = [
	[
		"JBL Stage 220P",
		"3715 lei",
		"2890 lei",
		u("#353535")
	],
	[
		"JBL Stage 200P",
		"3080 lei",
		"2390 lei",
		u("#51443c")
	],
	[
		"JBL Stage 280F",
		"7700 lei",
		"6490 lei",
		u("#e8e8e8")
	],
	[
		"JBL Stage 260F",
		"6600 lei",
		"4990 lei",
		u("#f2f2f2")
	],
	[
		"Neotech Neet 1008 2m",
		"2550 lei",
		"1990 lei",
		u("#151515")
	]
];
function f({ form: e }) {
	let [t, n] = a(!1), r = e?.action?.trim();
	return /* @__PURE__ */ c("section", {
		className: "jackfi-footer-newsletter",
		children: [
			/* @__PURE__ */ s("h3", { children: "Pentru a fi la curent cu ultimele noutăți și știri, abonați-vă la Newsletter" }),
			/* @__PURE__ */ c("form", {
				className: "jackfi-newsletter-form",
				action: r || void 0,
				method: e?.method || "post",
				onSubmit: (e) => {
					r || (e.preventDefault(), n(!0));
				},
				children: [
					/* @__PURE__ */ c("label", { children: ["Email Address*", /* @__PURE__ */ s("input", {
						type: "email",
						name: e?.emailFieldName || "EMAIL",
						required: !0
					})] }),
					/* @__PURE__ */ c("label", { children: ["First Name", /* @__PURE__ */ s("input", {
						type: "text",
						name: "FNAME"
					})] }),
					/* @__PURE__ */ c("label", { children: ["Last Name", /* @__PURE__ */ s("input", {
						type: "text",
						name: "LNAME"
					})] }),
					/* @__PURE__ */ s("small", { children: "* = câmp necesar" }),
					/* @__PURE__ */ c("fieldset", { children: [
						/* @__PURE__ */ s("legend", { children: "Preferred Format" }),
						/* @__PURE__ */ c("label", { children: [
							/* @__PURE__ */ s("input", {
								type: "radio",
								name: "EMAILTYPE",
								value: "html",
								defaultChecked: !0
							}),
							" ",
							"HTML"
						] }),
						/* @__PURE__ */ c("label", { children: [/* @__PURE__ */ s("input", {
							type: "radio",
							name: "EMAILTYPE",
							value: "text"
						}), " Text"] })
					] }),
					(e?.hiddenFields || []).map(({ name: e, value: t }) => /* @__PURE__ */ s("input", {
						type: "hidden",
						name: e,
						value: t
					}, e)),
					/* @__PURE__ */ s("button", {
						type: "submit",
						children: "Abonează-te"
					})
				]
			}),
			t ? /* @__PURE__ */ s("p", {
				className: "jackfi-newsletter-warning",
				role: "alert",
				children: "Formularul de abonare nu este configurat."
			}) : null
		]
	});
}
function p({ newsletterForm: e, showNewsletter: t }) {
	return /* @__PURE__ */ c("div", {
		className: `jackfi-footer-fallback${t ? " has-newsletter" : ""}`,
		children: [
			/* @__PURE__ */ c("section", { children: [
				/* @__PURE__ */ s("h3", { children: "Linkuri Utile" }),
				/* @__PURE__ */ s("a", {
					href: "/termeni-conditii/",
					children: "Termeni & Condiții"
				}),
				/* @__PURE__ */ s("a", {
					href: "/blog/",
					children: "BLOG"
				}),
				/* @__PURE__ */ s("a", {
					href: "/contact/",
					children: "Contact"
				}),
				/* @__PURE__ */ s("a", {
					href: "/cum-cumpar/",
					children: "Cum Cumpăr"
				}),
				/* @__PURE__ */ s("a", {
					href: "/retur/",
					children: "Returnarea produselor"
				}),
				/* @__PURE__ */ s("a", {
					href: "/contul-meu/",
					children: "Contul Meu"
				}),
				/* @__PURE__ */ s("a", {
					href: "/status-comanda/",
					children: "Status Comanda"
				}),
				/* @__PURE__ */ s("a", {
					href: "/contact/",
					children: "Find us on Google+"
				})
			] }),
			/* @__PURE__ */ c("section", { children: [
				/* @__PURE__ */ s("h3", { children: "Cum ne găsești" }),
				/* @__PURE__ */ s("strong", { children: "Office:" }),
				/* @__PURE__ */ c("p", { children: [
					/* @__PURE__ */ s("a", {
						href: "tel:0724065445",
						children: "0724.065.445"
					}),
					/* @__PURE__ */ s("br", {}),
					/* @__PURE__ */ s("a", {
						href: "tel:0723425255",
						children: "0723.425.255"
					})
				] }),
				/* @__PURE__ */ s("a", {
					href: "mailto:support@jack-fi.ro",
					children: "support@jack-fi.ro"
				}),
				/* @__PURE__ */ s("strong", { children: "Departament Vânzări:" }),
				/* @__PURE__ */ s("p", { children: /* @__PURE__ */ s("a", {
					href: "tel:0724065445",
					children: "0724.065.445"
				}) }),
				/* @__PURE__ */ s("a", {
					href: "mailto:sales@audioconcept.ro",
					children: "sales@audioconcept.ro"
				}),
				/* @__PURE__ */ s("strong", { children: "Departament Tehnic:" }),
				/* @__PURE__ */ s("p", { children: /* @__PURE__ */ s("a", {
					href: "tel:0724065445",
					children: "0724.065.445"
				}) }),
				/* @__PURE__ */ s("a", {
					href: "mailto:sales@audioconcept.ro",
					children: "sales@audioconcept.ro"
				}),
				/* @__PURE__ */ s("strong", { children: "Adresa noastră este:" }),
				/* @__PURE__ */ c("p", {
					className: "jackfi-footer-address",
					children: [
						"Str. IZVOR 82-84",
						/* @__PURE__ */ s("br", {}),
						"ORAR Luni-Vineri 12-20",
						/* @__PURE__ */ s("br", {}),
						"Sâmbăta cu programare",
						/* @__PURE__ */ s("br", {}),
						"PREALABILA 11-16",
						/* @__PURE__ */ s("br", {}),
						"Pentru detalii și programări inclusiv sâmbăta vă rugăm sunați la",
						" ",
						/* @__PURE__ */ s("a", {
							href: "tel:0724065445",
							children: "0724.065.445"
						})
					]
				}),
				/* @__PURE__ */ s("img", {
					className: "jackfi-footer-map",
					src: "https://www.jack-fi.ro/wp-content/uploads/2012/04/minimap.jpg",
					alt: "Hartă - Str. Izvor 82-84",
					loading: "lazy"
				}),
				/* @__PURE__ */ c("p", { children: [/* @__PURE__ */ s("a", {
					href: "/protectia-consumatorului/",
					children: "ANPC"
				}), " Asociația Națională pentru Protecția Consumatorului"] })
			] }),
			/* @__PURE__ */ c("section", { children: [/* @__PURE__ */ s("h3", { children: "Cele mai căutate produse" }), d.map(([e, t, n, r]) => /* @__PURE__ */ c("a", {
				className: "jackfi-footer-product",
				href: "/categorie/boxe/",
				children: [/* @__PURE__ */ s("img", {
					src: r,
					alt: ""
				}), /* @__PURE__ */ c("span", { children: [/* @__PURE__ */ s("b", { children: e }), /* @__PURE__ */ c("small", { children: [
					/* @__PURE__ */ s("del", { children: t }),
					" ",
					n
				] })] })]
			}, e))] }),
			t ? /* @__PURE__ */ s(f, { form: e }) : null
		]
	});
}
function m({ data: e = {} }) {
	let { copyrightClass: t = "", copyrightHtml: n = "", footerClass: r = "", footerMainHtml: i = "", footerSidebarHtml: a = "", newsletterForm: o = null, showNewsletter: u = !1, showFooter: d = !0 } = e;
	return /* @__PURE__ */ c("div", {
		className: "jackfi-footer-root",
		children: [d ? /* @__PURE__ */ s("div", {
			className: `group ${r}`,
			id: "footer",
			children: /* @__PURE__ */ c("div", {
				className: "inner",
				children: [
					i ? /* @__PURE__ */ c("div", {
						className: `jackfi-footer-fallback${u ? " has-newsletter" : ""}`,
						children: [/* @__PURE__ */ s(l, { html: i }), u ? /* @__PURE__ */ s(f, { form: o }) : null]
					}) : /* @__PURE__ */ s(p, {
						newsletterForm: o,
						showNewsletter: u
					}),
					a ? /* @__PURE__ */ s("div", {
						className: "footer-sidebar",
						children: /* @__PURE__ */ s(l, { html: a })
					}) : null,
					/* @__PURE__ */ s("div", { className: "clear" })
				]
			})
		}) : null, /* @__PURE__ */ s("div", {
			className: `group ${t}`,
			id: "copyright",
			children: /* @__PURE__ */ s("div", {
				className: "inner group",
				children: /* @__PURE__ */ s(l, { html: n })
			})
		})]
	});
}
// jackfi-components/src/MobileDrawer.jsx
function h({ children: e, id: n, open: r, onClose: i, title: a = "MENU" }) {
	return t(() => {
		if (!r) return;
		let e = document.body.style.overflow, t = (e) => {
			e.key === "Escape" && i();
		};
		return document.body.style.overflow = "hidden", document.addEventListener("keydown", t), () => {
			document.body.style.overflow = e, document.removeEventListener("keydown", t);
		};
	}, [r, i]), /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("button", {
		"aria-label": `Close ${a.toLowerCase()}`,
		className: "jackfi-drawer__backdrop",
		onClick: i,
		tabIndex: r ? 0 : -1,
		type: "button"
	}), /* @__PURE__ */ c("div", {
		"aria-label": a,
		"aria-modal": r ? "true" : void 0,
		className: "jackfi-drawer__panel sommerce-menu__panel",
		id: n,
		role: r ? "dialog" : void 0,
		children: [/* @__PURE__ */ c("div", {
			className: "jackfi-drawer__header",
			children: [/* @__PURE__ */ s("strong", { children: a }), /* @__PURE__ */ s("button", {
				"aria-label": `Close ${a.toLowerCase()}`,
				className: "jackfi-drawer__close",
				onClick: i,
				type: "button",
				children: "×"
			})]
		}), e]
	})] });
}
// jackfi-components/src/MobileNavbar.jsx
function g(e = "") {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("producator");
}
function _(e = "") {
	return e.replace(/^\s*-\s*/, "");
}
function v(e = "") {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("oferte speciale");
}
function y({ items: e, closeMenu: t }) {
	let n = i(null), a = e?.length === 1 && e[0].children?.length ? e[0] : null, o = a?.label || "Branduri", l = (a?.children || e || []).filter((e) => e.image);
	return r(() => {
		let e = n.current, t = e?.closest(".is-producers-menu");
		if (!e || !t) return;
		let r = () => {
			let n = t.getBoundingClientRect().left;
			e.style.setProperty("--sommerce-producer-center", `${window.innerWidth / 2 - n}px`);
		};
		return r(), window.addEventListener("resize", r), () => window.removeEventListener("resize", r);
	}, []), l.length ? /* @__PURE__ */ c("ul", {
		className: "sommerce-menu__list sommerce-menu__producer-grid",
		"data-depth": "1",
		ref: n,
		children: [/* @__PURE__ */ s("li", {
			className: "sommerce-menu__producer-heading",
			children: o
		}), l.map((e) => /* @__PURE__ */ s("li", {
			className: "sommerce-menu__item",
			children: /* @__PURE__ */ s("a", {
				"aria-label": e.label,
				className: "sommerce-menu__link",
				href: e.url,
				onClick: t,
				title: e.label,
				children: /* @__PURE__ */ s("img", {
					alt: _(e.label),
					className: "sommerce-menu__brand-logo",
					loading: "lazy",
					src: e.image
				})
			})
		}, e.id ?? `${e.label}-${e.url}`))]
	}) : null;
}
function b({ items: e, closeMenu: t, depth: n = 0, parentUrl: r = "" }) {
	return e?.length ? /* @__PURE__ */ c("ul", {
		className: "sommerce-menu__list",
		"data-depth": n,
		children: [n > 0 && r ? /* @__PURE__ */ s("li", {
			className: "sommerce-menu__view-all",
			children: /* @__PURE__ */ c("a", {
				href: r,
				onClick: t,
				children: ["Vezi toate ", /* @__PURE__ */ s("span", {
					"aria-hidden": "true",
					children: "→"
				})]
			})
		}) : null, e.map((e) => /* @__PURE__ */ s(w, {
			closeMenu: t,
			depth: n,
			item: e
		}, e.id ?? `${n}-${e.label}-${e.url}`))]
	}) : null;
}
function x({ closeMenu: e, depth: t, hasChildren: n = !1, item: r, onParentClick: i }) {
	let a = !t && v(r.label);
	return /* @__PURE__ */ c("a", {
		"aria-current": r.current ? "page" : void 0,
		className: "sommerce-menu__link",
		href: r.url,
		onClick: n ? i : e,
		children: [
			a ? /* @__PURE__ */ c("svg", {
				"aria-hidden": "true",
				className: "sommerce-menu__sale-icon",
				viewBox: "0 0 24 24",
				children: [/* @__PURE__ */ s("path", { d: "M2 14 14 2h8v8L10 22z" }), /* @__PURE__ */ s("circle", {
					cx: "17.5",
					cy: "6.5",
					r: "1.3"
				})]
			}) : null,
			/* @__PURE__ */ s("span", { children: _(r.label) }),
			n ? /* @__PURE__ */ s("span", {
				"aria-hidden": "true",
				className: `sommerce-menu__arrow sommerce-menu__link-arrow${t > 0 ? " is-sideways" : ""}`
			}) : null
		]
	});
}
function S({ closeMenu: e, depth: t, item: n }) {
	let [r, i] = a(!1), o = t === 0 && g(n.label);
	return /* @__PURE__ */ c("li", {
		className: `sommerce-menu__item has-children${n.current ? " is-current" : ""}${r ? " is-submenu-open" : ""}${o ? " is-producers-menu" : ""}`,
		children: [
			/* @__PURE__ */ s(x, {
				closeMenu: e,
				depth: t,
				hasChildren: !0,
				item: n,
				onParentClick: (t) => {
					window.innerWidth <= 980 ? (t.preventDefault(), t.stopPropagation(), i((e) => !e)) : e();
				}
			}),
			/* @__PURE__ */ s("button", {
				"aria-expanded": r,
				"aria-label": `${r ? "Collapse" : "Expand"} ${n.label}`,
				className: "sommerce-menu__submenu-toggle",
				onClick: () => i((e) => !e),
				type: "button",
				children: /* @__PURE__ */ s("span", {
					"aria-hidden": "true",
					className: "sommerce-menu__arrow"
				})
			}),
			o ? /* @__PURE__ */ s(y, {
				items: n.children,
				closeMenu: e
			}) : /* @__PURE__ */ s(b, {
				items: n.children,
				closeMenu: e,
				depth: t + 1,
				parentUrl: n.url
			})
		]
	});
}
function C({ closeMenu: e, depth: t, item: n }) {
	return /* @__PURE__ */ s("li", {
		className: `sommerce-menu__item${n.current ? " is-current" : ""}`,
		children: /* @__PURE__ */ s(x, {
			closeMenu: e,
			depth: t,
			item: n
		})
	});
}
function w(e) {
	return e.item.children?.length ? /* @__PURE__ */ s(S, { ...e }) : /* @__PURE__ */ s(C, { ...e });
}
function T({ items: t, label: r = "Menu" }) {
	let [i, o] = a(!1), l = n(), u = e(() => o(!1), []);
	return /* @__PURE__ */ c("nav", {
		"aria-label": r,
		className: `sommerce-menu${i ? " is-open" : ""}`,
		children: [/* @__PURE__ */ c("button", {
			"aria-controls": l,
			"aria-expanded": i,
			className: "sommerce-menu__toggle",
			onClick: () => o((e) => !e),
			type: "button",
			children: [/* @__PURE__ */ c("span", {
				"aria-hidden": "true",
				className: "sommerce-menu__toggle-icon",
				children: [
					/* @__PURE__ */ s("i", {}),
					/* @__PURE__ */ s("i", {}),
					/* @__PURE__ */ s("i", {})
				]
			}), /* @__PURE__ */ s("span", { children: r })]
		}), /* @__PURE__ */ s(h, {
			id: l,
			onClose: u,
			open: i,
			title: "MENU",
			children: /* @__PURE__ */ s(b, {
				items: t,
				closeMenu: u
			})
		})]
	});
}
// jackfi-components/src/Header.jsx
function E(e) {
	if (e.icon && e.icon !== "lock") return e.icon;
	if (e.icon === "lock") return /login/i.test(e.label) ? "login" : "logout";
	let t = e.label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	return t.includes("logout") || t.includes("deconect") ? "logout" : t.includes("login") || t.includes("autentif") ? "login" : t.includes("showroom") ? "showroom" : t.includes("contact") ? "contact" : t.includes("cum cumpar") ? "how-to-buy" : "";
}
function D({ name: e }) {
	return e ? /* @__PURE__ */ s("svg", {
		"aria-hidden": "true",
		className: "sommerce-header__utility-icon",
		fill: "none",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ s("g", {
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			strokeWidth: "1.7",
			children: {
				login: /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("path", { d: "M10 5V3h8v18h-8v-2" }), /* @__PURE__ */ s("path", { d: "m3 12 4-4m-4 4 4 4m-4-4h11" })] }),
				logout: /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("path", { d: "M14 5V3H6v18h8v-2" }), /* @__PURE__ */ s("path", { d: "m21 12-4-4m4 4-4 4m4-4H10" })] }),
				showroom: /* @__PURE__ */ c(o, { children: [
					/* @__PURE__ */ s("path", { d: "M4 10h16l-2-6H6l-2 6Z" }),
					/* @__PURE__ */ s("path", { d: "M5 10v10h14V10M9 20v-6h6v6" }),
					/* @__PURE__ */ s("path", { d: "M4 10c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0" })
				] }),
				contact: /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("path", { d: "M3 5h18v14H3z" }), /* @__PURE__ */ s("path", { d: "m3 6 9 7 9-7" })] }),
				"how-to-buy": /* @__PURE__ */ c(o, { children: [
					/* @__PURE__ */ s("path", { d: "M4 5h2l2 10h9l2-7H7" }),
					/* @__PURE__ */ s("circle", {
						cx: "10",
						cy: "19",
						r: "1"
					}),
					/* @__PURE__ */ s("circle", {
						cx: "17",
						cy: "19",
						r: "1"
					}),
					/* @__PURE__ */ s("path", { d: "M14 3a3 3 0 0 1 0 5c-1 .5-1 1-1 2m0 2h.01" })
				] })
			}[e]
		})
	}) : null;
}
function O({ data: e = {} }) {
	let { siteName: t = "Jack-fi", homeUrl: n = "/", logoUrl: r = "", description: i = "", utilityItems: a = [], searchAction: o = "/", cart: l = null, menuItems: u = [] } = e;
	return /* @__PURE__ */ s("div", {
		className: "sommerce-header sommerce-header--modern",
		children: /* @__PURE__ */ s("div", {
			className: "sommerce-header__container",
			children: /* @__PURE__ */ c("div", {
				className: "sommerce-header__inner",
				children: [
					/* @__PURE__ */ s("nav", {
						"aria-label": "Utility navigation",
						className: "sommerce-header__utility",
						children: a.map((e) => {
							let t = E(e);
							return /* @__PURE__ */ c("a", {
								className: t ? `has-icon is-${t}` : "",
								href: e.url,
								children: [/* @__PURE__ */ s(D, { name: t }), e.label]
							}, `${e.label}-${e.url}`);
						})
					}),
					/* @__PURE__ */ c("div", {
						className: "sommerce-header__middle",
						children: [
							/* @__PURE__ */ c("a", {
								className: "sommerce-header__logo",
								href: n,
								title: t,
								children: [r ? /* @__PURE__ */ s("img", {
									alt: `${t} logo`,
									src: r
								}) : /* @__PURE__ */ s("span", { children: t }), i && /* @__PURE__ */ s("small", { children: i })]
							}),
							/* @__PURE__ */ c("form", {
								action: o,
								className: "sommerce-header__search",
								method: "get",
								role: "search",
								children: [
									/* @__PURE__ */ s("label", {
										className: "screen-reader-text",
										htmlFor: "sommerce-header-search",
										children: "Search"
									}),
									/* @__PURE__ */ s("input", {
										id: "sommerce-header-search",
										name: "s",
										placeholder: "Caută produse sau branduri...",
										type: "search"
									}),
									/* @__PURE__ */ s("button", {
										"aria-label": "Caută",
										type: "submit",
										children: /* @__PURE__ */ c("svg", {
											"aria-hidden": "true",
											className: "sommerce-header__search-icon",
											viewBox: "0 0 24 24",
											children: [/* @__PURE__ */ s("circle", {
												cx: "10",
												cy: "10",
												r: "7.5"
											}), /* @__PURE__ */ s("path", { d: "m16 16 6 6" })]
										})
									})
								]
							}),
							l && /* @__PURE__ */ c("a", {
								className: "sommerce-header__cart",
								href: l.url,
								children: [/* @__PURE__ */ c("span", {
									className: "sommerce-header__cart-icon-wrap",
									children: [/* @__PURE__ */ c("svg", {
										"aria-hidden": "true",
										className: "sommerce-header__cart-icon",
										viewBox: "0 0 24 24",
										children: [
											/* @__PURE__ */ s("path", { d: "M1 3h3l3 13h13l2-10H5" }),
											/* @__PURE__ */ s("circle", {
												cx: "9",
												cy: "20",
												r: "1.5"
											}),
											/* @__PURE__ */ s("circle", {
												cx: "18",
												cy: "20",
												r: "1.5"
											})
										]
									}), l.count ? /* @__PURE__ */ s("b", {
										className: "sommerce-header__cart-count",
										children: l.count
									}) : null]
								}), /* @__PURE__ */ c("span", {
									className: "sommerce-header__cart-copy",
									children: [/* @__PURE__ */ s("small", { children: "Coșul meu" }), /* @__PURE__ */ s("strong", { children: l.total })]
								})]
							})
						]
					}),
					/* @__PURE__ */ s("div", {
						className: "sommerce-header__menu",
						children: /* @__PURE__ */ s(T, {
							items: u,
							label: "MENU"
						})
					})
				]
			})
		})
	});
}
// jackfi-components/src/ProductCard.jsx
function k(e) {
	return e.replace(/pre(?:ț|t)ul\s+ini(?:ț|t)ial\s+a\s+fost\s*:?/gi, "").replace(/pre(?:ț|t)ul\s+curent\s+este\s*:?/gi, "").replace(/\s*interval\s+de\s+pre(?:ț|t)uri\s*:\s*[\d.,]+\s*lei\s*p(?:â|a)na\s+la\s*[\d.,]+\s*lei/gi, "").replace(/(\d{4,}(?:[.,]\d+)?)\s*(?:lei\s*)?[-–—]\s*\d{4,}(?:[.,]\d+)?(\s*lei)?/gi, "$1$2").replace(/\b\d{4,}(?:[.,]\d+)?\b/g, (e) => {
		let t = /^\d{1,3}(?:\.\d{3})+$/.test(e) ? e.replace(/\./g, "") : e.replace(",", "."), n = Number(t);
		return Number.isFinite(n) ? n.toLocaleString("ro-RO") : e;
	});
}
function A(e) {
	let t = document.createElement("textarea");
	return t.innerHTML = e, t.value;
}
function j(e) {
	return A(k(e.replace(/<[^>]+>/g, " ").replace(/.*?interval\s+de\s+pre(?:ț|t)uri.*?:\s*[\d.,]+\s*lei\s*p(?:â|a)na\s+la\s*[\d.,]+\s*lei.*/i, "")).replace(/\s+/g, " ").trim());
}
function M(e) {
	let t = k(e), n = t.match(/<del[^>]*>([\s\S]*?)<\/del>/i), r = t.match(/<ins[^>]*>([\s\S]*?)<\/ins>/i);
	if (n || r) return /* @__PURE__ */ c(o, { children: [n && /* @__PURE__ */ s("del", { children: j(n[1]) }), r && /* @__PURE__ */ s("ins", { children: j(r[1]) })] });
	let i = t.replace(/<[^>]+>/g, " ");
	if (/interval\s+de\s+pre(?:ț|t)uri|p(?:â|a)na\s+la/i.test(i)) {
		let e = i.match(/\d{1,3}(?:[.\s]\d{3})*(?:[.,]\d+)?/);
		if (e) return `${e[0]} lei`;
	}
	return j(t);
}
function N({ data: e = {} }) {
	let { image: t = "", imageAlt: n = "", images: r = [], gallery: i = [], title: a = "", price: o = "", priceHtml: l = "", rating: u = 0, ratingCount: d = 0, ratingHtml: f = "", url: p = "#", detailsUrl: m = p, optionsUrl: h = p, optionsLabel: g = "Opțiuni" } = e, _ = (Array.isArray(r) && r.length ? r : Array.isArray(i) && i.length ? i : t ? [t] : []).map((e) => typeof e == "string" ? { src: e } : e).filter((e) => e?.src || e?.url || e?.image), v = _[0], y = v?.src || v?.url || v?.image, b = v?.alt || n || a;
	return /* @__PURE__ */ c("article", {
		className: `jackfi-product-card${d > 0 || u > 0 || f ? " has-reviews" : ""}`,
		children: [
			_.length > 0 && /* @__PURE__ */ s("a", {
				className: "jackfi-product-card__image-link",
				href: p,
				children: /* @__PURE__ */ s("img", {
					className: "jackfi-product-card__image",
					src: y,
					alt: b
				})
			}),
			/* @__PURE__ */ s("h2", {
				className: "jackfi-product-card__title",
				children: /* @__PURE__ */ s("a", {
					href: p,
					children: a
				})
			}),
			(l || o) && /* @__PURE__ */ s("div", {
				className: "jackfi-product-card__price",
				children: l ? /* @__PURE__ */ s("span", { children: M(l) }) : o
			}),
			(f || d > 0 || u > 0) && /* @__PURE__ */ c("div", {
				className: "jackfi-product-card__rating",
				"aria-label": `${u || 5} out of 5 stars`,
				children: [f ? /* @__PURE__ */ s("span", { dangerouslySetInnerHTML: { __html: f } }) : "★★★★★", d > 0 && /* @__PURE__ */ c("span", {
					className: "jackfi-product-card__review-count",
					children: [
						"(",
						d,
						")"
					]
				})]
			}),
			/* @__PURE__ */ c("div", {
				className: "jackfi-product-card__actions",
				children: [/* @__PURE__ */ s("a", {
					className: "jackfi-product-card__details",
					href: m,
					children: "DETALII"
				}), /* @__PURE__ */ s("a", {
					className: "jackfi-product-card__options",
					href: h,
					children: g
				})]
			})
		]
	});
}
export { m as Footer, O as Header, T as Menu, T as MobileNavbar, h as MobileDrawer, N as ProductCard };
